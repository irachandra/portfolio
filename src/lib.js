import { useEffect } from "react";

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

// Files in public/ live under the deploy base path.
export function asset(path) {
  return import.meta.env.BASE_URL + path;
}
