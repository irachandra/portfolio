// GitHub Pages has no SPA fallback: serving index.html as 404.html lets
// deep links like /work/lux-studio load the app, which then routes them.
import { copyFileSync } from "node:fs";
copyFileSync("dist/index.html", "dist/404.html");
console.log("dist/404.html written");
