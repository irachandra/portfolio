import { useEffect } from "react";

export function usePageTitle(title) {
  // While prerendering there's no document, so hand the title to tools/prerender.mjs.
  if (typeof document === "undefined") globalThis.__pageTitle = title;
  useEffect(() => {
    document.title = title;
  }, [title]);
}

// Files in public/ live under the deploy base path.
export function asset(path) {
  return import.meta.env.BASE_URL + path;
}
