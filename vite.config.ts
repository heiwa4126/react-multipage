import react from "@vitejs/plugin-react";
import { defineConfig, lazyPlugins } from "vite-plus";
// import cdn from "vite-plugin-cdn-import";

// https://vitejs.dev/config/
export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {},
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  plugins: lazyPlugins(() => [react()]),
  base: process.env.GITHUB_REPO_NAME ?? "/",
  build: {
    minify: true,
    rolldownOptions: {
      external: ["react", "react-dom/client"],
      input: {
        index: "index.html",
        about: "about.html",
        "404": "404.html",
      },
      output: {
        minify: {
          compress: {
            dropConsole: true,
            dropDebugger: true,
          },
        },
      },
    },
  },
});
