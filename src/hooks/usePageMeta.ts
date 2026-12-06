import { useEffect } from "react";
import { SITE_URL } from "../content/site";

interface PageMeta {
  title: string;
  description: string;
  path: string;
  image?: string;
}

const setMeta = (selector: string, attribute: "content" | "href", value: string) => {
  const element = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
  if (!element) return undefined;
  const previous = element.getAttribute(attribute);
  element.setAttribute(attribute, value);
  return () => {
    if (previous !== null) element.setAttribute(attribute, previous);
  };
};

/**
 * Keeps <head> in sync during client-side navigation.
 * Crawlers never depend on this: the build prerenders the same tags into static HTML.
 */
export const usePageMeta = ({ title, description, path, image }: PageMeta) => {
  useEffect(() => {
    const url = new URL(path, SITE_URL).href;
    const previousTitle = document.title;
    document.title = title;
    const restore = [
      setMeta('meta[name="description"]', "content", description),
      setMeta('meta[property="og:title"]', "content", title),
      setMeta('meta[property="og:description"]', "content", description),
      setMeta('meta[property="og:url"]', "content", url),
      setMeta('meta[name="twitter:title"]', "content", title),
      setMeta('meta[name="twitter:description"]', "content", description),
      setMeta('link[rel="canonical"]', "href", url),
      image ? setMeta('meta[property="og:image"]', "content", new URL(image, SITE_URL).href) : undefined,
      image ? setMeta('meta[name="twitter:image"]', "content", new URL(image, SITE_URL).href) : undefined,
    ];
    return () => {
      document.title = previousTitle;
      restore.forEach((undo) => undo?.());
    };
  }, [title, description, path, image]);
};
