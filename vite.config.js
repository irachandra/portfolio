import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// BASE is the path the site is served from. "/" for a custom domain or a
// username.github.io repo; "/portfolio/" for github.com/irachandra/portfolio on Pages.
export default defineConfig({
  base: process.env.BASE || "/",
  plugins: [react()],
});
