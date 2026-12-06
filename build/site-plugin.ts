import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import type { OutputBundle, OutputChunk } from "rollup";
import type { Plugin, ResolvedConfig } from "vite";
import { caseStudies } from "../src/content/caseStudies";
import { getProject } from "../src/content/projects";
import { SITE_URL } from "../src/content/site";
import type { BuildStats } from "../src/lib/buildStats";

interface Options {
  /** Maximum gzip size, in KB, of the JavaScript needed to render the first page. */
  budgetKb: number;
}

const kb = (bytes: number) => Math.round((bytes / 1024) * 10) / 10;
const gzip = (source: string | Uint8Array) => gzipSync(source, { level: 9 }).length;

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const setTag = (html: string, attribute: string, value: string) => {
  const pattern = new RegExp(`(<meta\\s+${attribute}\\s+content=")[^"]*(")`);
  if (!pattern.test(html)) throw new Error(`site-plugin: <meta ${attribute}> not found in index.html`);
  return html.replace(pattern, `$1${escapeHtml(value)}$2`);
};

const withPageMeta = (html: string, meta: { title: string; description: string; url: string; image: string; robots?: string }) => {
  let output = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  output = setTag(output, 'name="description"', meta.description);
  output = setTag(output, 'property="og:title"', meta.title);
  output = setTag(output, 'property="og:description"', meta.description);
  output = setTag(output, 'property="og:url"', meta.url);
  output = setTag(output, 'property="og:image"', meta.image);
  output = setTag(output, 'name="twitter:title"', meta.title);
  output = setTag(output, 'name="twitter:description"', meta.description);
  output = setTag(output, 'name="twitter:image"', meta.image);
  if (meta.robots) output = setTag(output, 'name="robots"', meta.robots);
  return output.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${meta.url}$2`);
};

/** Static JS needed for the entry: the entry chunk plus everything it imports statically. */
const initialChunks = (bundle: OutputBundle) => {
  const chunks = Object.values(bundle).filter((item): item is OutputChunk => item.type === "chunk");
  const byName = new Map(chunks.map((chunk) => [chunk.fileName, chunk]));
  const seen = new Set<string>();
  const visit = (chunk: OutputChunk) => {
    if (seen.has(chunk.fileName)) return;
    seen.add(chunk.fileName);
    chunk.imports.forEach((name) => {
      const imported = byName.get(name);
      if (imported) visit(imported);
    });
  };
  chunks.filter((chunk) => chunk.isEntry).forEach(visit);
  return { all: chunks, initial: chunks.filter((chunk) => seen.has(chunk.fileName)) };
};

const countTests = (root: string) => {
  const dir = path.join(root, "tests", "e2e");
  if (!fs.existsSync(dir)) return 0;
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".spec.ts"))
    .reduce((total, file) => total + (fs.readFileSync(path.join(dir, file), "utf8").match(/^\s*test\(/gm)?.length ?? 0), 0);
};

/**
 * Production-only build step:
 * 1. Enforces a JavaScript performance budget (fails the build when exceeded).
 * 2. Prerenders route-specific HTML for every case study, so crawlers and link previews get real metadata.
 * 3. Emits 404.html, sitemap.xml and build-stats.json (the numbers shown in the "Measured" section).
 */
export const sitePlugin = ({ budgetKb }: Options): Plugin => {
  let config: ResolvedConfig;
  let stats: Omit<BuildStats, "prerenderedRoutes"> | null = null;

  return {
    name: "portfolio:site",
    configResolved(resolved) {
      config = resolved;
    },
    // `vite preview` parity with production routing: serve prerendered /work/:slug/index.html.
    configurePreviewServer(server) {
      const outDir = path.resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use((req, _res, next) => {
        const [pathname = "/", query = ""] = (req.url ?? "/").split("?");
        if (pathname !== "/" && !path.extname(pathname)) {
          const candidate = path.join(outDir, pathname, "index.html");
          if (candidate.startsWith(outDir) && fs.existsSync(candidate)) req.url = `${pathname.replace(/\/$/, "")}/index.html${query ? `?${query}` : ""}`;
        }
        next();
      });
    },
    generateBundle(_options, bundle) {
      if (config.command !== "build") return;
      const { all, initial } = initialChunks(bundle);
      const initialJsKb = kb(initial.reduce((sum, chunk) => sum + gzip(chunk.code), 0));
      const totalJsKb = kb(all.reduce((sum, chunk) => sum + gzip(chunk.code), 0));
      const cssKb = kb(
        Object.values(bundle)
          .filter((item) => item.type === "asset" && item.fileName.endsWith(".css"))
          .reduce((sum, item) => sum + (item.type === "asset" ? gzip(item.source) : 0), 0),
      );

      if (initialJsKb > budgetKb) {
        this.error(`JavaScript budget exceeded: initial JS is ${initialJsKb} KB gzip, budget is ${budgetKb} KB.`);
      }

      const pkg = JSON.parse(fs.readFileSync(path.join(config.root, "package.json"), "utf8")) as { dependencies?: Record<string, string> };
      stats = {
        generatedAt: new Date().toISOString(),
        budgetKb,
        initialJsKb,
        totalJsKb,
        cssKb,
        chunks: all.length,
        e2eTests: countTests(config.root),
        runtimeDependencies: Object.keys(pkg.dependencies ?? {}).length,
      };
      config.logger.info(`\n  budget  initial JS ${initialJsKb} KB / ${budgetKb} KB gzip · all JS ${totalJsKb} KB · CSS ${cssKb} KB`);
    },
    closeBundle() {
      if (!stats) return;
      const outDir = path.resolve(config.root, config.build.outDir);
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      const routes = ["/"];

      for (const study of Object.values(caseStudies)) {
        const project = getProject(study.slug);
        if (!project) throw new Error(`site-plugin: case study "${study.slug}" has no matching project`);
        const route = `/work/${study.slug}`;
        const html = withPageMeta(template, {
          title: `${project.title} — Frontend case study | Ahmed Naser`,
          description: study.metaDescription,
          url: `${SITE_URL}${route}`,
          image: `${SITE_URL}/images/og/${study.slug}.jpg`,
        });
        fs.mkdirSync(path.join(outDir, route), { recursive: true });
        fs.writeFileSync(path.join(outDir, route, "index.html"), html);
        routes.push(route);
      }

      fs.writeFileSync(
        path.join(outDir, "404.html"),
        withPageMeta(template, {
          title: "Page not found — Ahmed Naser",
          description: "This page does not exist.",
          url: `${SITE_URL}/404`,
          image: `${SITE_URL}/og.jpg`,
          robots: "noindex, follow",
        }),
      );

      const today = stats.generatedAt.slice(0, 10);
      fs.writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
          .map((route) => `  <url><loc>${SITE_URL}${route === "/" ? "/" : route}</loc><lastmod>${today}</lastmod></url>`)
          .join("\n")}\n</urlset>\n`,
      );

      const output: BuildStats = { ...stats, prerenderedRoutes: routes.length };
      fs.writeFileSync(path.join(outDir, "build-stats.json"), `${JSON.stringify(output, null, 2)}\n`);
      config.logger.info(`  prerendered ${routes.length} routes · wrote 404.html, sitemap.xml, build-stats.json`);
    },
  };
};
