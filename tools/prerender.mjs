// Writes a real HTML file for every page, so link previews, crawlers and tools
// that don't run JavaScript see the content. The app then hydrates it in the browser.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const template = readFileSync("dist/index.html", "utf8");
const { render, paths } = await import(pathToFileURL("dist-ssr/entry-server.js").href);

const siteUrl = template.match(/property="og:url" content="([^"]*)"/)[1];
const defaultDescription = template.match(/name="description" content="([^"]*)"/)[1];

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Values are already HTML-escaped. Function replacers keep any "$" in them literal.
function setMeta(html, attr, name, value) {
  return html.replace(new RegExp(`(${attr}="${name}" content=")[^"]*(")`), (_, a, b) => a + value + b);
}

function page({ html, title }, path) {
  // A page's summary line, when it has one, becomes its description.
  const summary = html.match(/<p class="summary">([\s\S]*?)<\/p>/);
  const description = summary ? summary[1].replace(/<[^>]+>/g, "") : defaultDescription;
  let out = template.replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  if (title) {
    out = out.replace(/<title>[^<]*<\/title>/, () => `<title>${escape(title)}</title>`);
    out = setMeta(out, "property", "og:title", escape(title));
  }
  out = setMeta(out, "name", "description", description);
  out = setMeta(out, "property", "og:description", description);
  out = setMeta(out, "property", "og:url", siteUrl + (path === "/" ? "" : path.slice(1) + "/"));
  return out;
}

function write(file, html) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

for (const path of paths) {
  write(path === "/" ? "dist/index.html" : join("dist", path, "index.html"), page(await render(path), path));
}

// GitHub Pages serves 404.html for any path without a file.
const notFound = page(await render("/404"), "/404");
write("dist/404.html", setMeta(notFound, "property", "og:url", siteUrl));

rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered ${paths.length} pages and 404.html`);
