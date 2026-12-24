import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DEFAULT_SEO, NOINDEX_PREFIXES, SEO_BY_PATH } from "./seoConfig";

const SITE_URL = "https://wedlock.com.au";

// Find the tag in <head>, or create it, then set its value.
function upsert(tag: "meta" | "link", key: string, keyValue: string, valueAttr: string, value: string) {
  let el = document.head.querySelector(`${tag}[${key}="${keyValue}"]`);
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(key, keyValue);
    document.head.appendChild(el);
  }
  el.setAttribute(valueAttr, value);
}

// Call once inside <Router>; updates title/meta on every route change.
export default function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const seo = SEO_BY_PATH[path] ?? DEFAULT_SEO;
    const noindex = NOINDEX_PREFIXES.some((p) => path === p || path.startsWith(p + "/"));
    const url = SITE_URL + (path === "/" ? "/" : path);
    const ogImage = seo.ogImage ?? DEFAULT_SEO.ogImage!;
    const siteName = seo.siteName ?? DEFAULT_SEO.siteName!;

    document.title = seo.title;
    upsert("meta", "name", "description", "content", seo.description);
    if (seo.keywords) {
      upsert("meta", "name", "keywords", "content", seo.keywords);
    } else {
      document.head.querySelector('meta[name="keywords"]')?.remove();
    }
    upsert("meta", "name", "robots", "content", noindex ? "noindex, nofollow" : "index, follow");
    upsert("link", "rel", "canonical", "href", url);

    // Open Graph Tags
    upsert("meta", "property", "og:type", "content", "website");
    upsert("meta", "property", "og:url", "content", url);
    upsert("meta", "property", "og:title", "content", seo.title);
    upsert("meta", "property", "og:description", "content", seo.description);
    upsert("meta", "property", "og:image", "content", ogImage);
    upsert("meta", "property", "og:site_name", "content", siteName);

    // Twitter Card Tags
    upsert("meta", "name", "twitter:card", "content", "summary_large_image");
    upsert("meta", "name", "twitter:url", "content", url);
    upsert("meta", "name", "twitter:title", "content", seo.title);
    upsert("meta", "name", "twitter:description", "content", seo.description);
    upsert("meta", "name", "twitter:image", "content", ogImage);
  }, [pathname]);
}
