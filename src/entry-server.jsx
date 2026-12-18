import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router-dom";
import { routes, basename } from "./App.jsx";
import { NOTES } from "./pages/Notes.jsx";

// Every page that gets its own HTML file at build time.
export const paths = [
  ...routes[0].children.map((r) => r.path).filter((p) => !p.includes(":") && p !== "*"),
  ...NOTES.map((n) => `/notes/${n.slug}`),
];

export async function render(path) {
  const handler = createStaticHandler(routes, { basename });
  const prefix = basename === "/" ? "" : basename;
  const context = await handler.query(new Request(new URL(prefix + path, "http://localhost")));
  const router = createStaticRouter(handler.dataRoutes, context);
  globalThis.__pageTitle = undefined;
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>
  );
  return { html, title: globalThis.__pageTitle };
}
