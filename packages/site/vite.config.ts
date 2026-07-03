import mdx from "@mdx-js/rollup";
import react from "@vitejs/plugin-react";
import highlight from "rehype-highlight";
import { defineConfig } from "vite";
// from: https://mikebifulco.com/posts/mdx-auto-link-headings-with-rehype-slug
// add IDs to any h1-h6 tag that doesn't have one, using a slug made from its text
import rehypeSlug from "rehype-slug";

// Builds the site
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), mdx({ rehypePlugins: [highlight, rehypeSlug] }) as any],
  // The workspace lib `webgpu-waveform-react` resolves its own copy of React
  // (peer dep pinned to 19.2.0) from its own node_modules, while the site uses
  // 19.2.4. Without dedupe, the production `vite build` bundles BOTH copies, so
  // the lib's hooks hit a null dispatcher at runtime:
  // "Cannot read properties of null (reading 'useState')". (Dev happens to
  // collapse to one copy via optimizeDeps, which is why it only broke in prod.)
  // Deduping forces a single React/ReactDOM copy in both build and dev.
  resolve: {
    dedupe: ["react", "react-dom"],
  },
  build: {
    outDir: "../../docs",
    rollupOptions: {
      input: {
        site: "./index.html",
      },
    },
    minify: false,
  },
  // instead of having absolute paths pointing at assets in `index.html`, use
  // relative paths. Works better with github pages where /assets/foobar.js
  // referes to another site
  base: "./",
});
