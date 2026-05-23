import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        "post-storm-pruning": resolve(
          __dirname,
          "pages/post-storm-pruning/index.html"
        ),
        "tree-trimming": resolve(__dirname, "pages/tree-trimming/index.html"),
        "debris-removal": resolve(
          __dirname,
          "pages/debris-removal/index.html"
        ),
        "tree-felling": resolve(__dirname, "pages/tree-felling/index.html"),
        about: resolve(__dirname, "pages/about/index.html"),
      },
    },
  },
});
