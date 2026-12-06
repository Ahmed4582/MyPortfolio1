/** Shape of /build-stats.json, written by build/site-plugin.ts after every production build. */
export interface BuildStats {
  generatedAt: string;
  budgetKb: number;
  initialJsKb: number;
  totalJsKb: number;
  cssKb: number;
  chunks: number;
  prerenderedRoutes: number;
  e2eTests: number;
  runtimeDependencies: number;
}
