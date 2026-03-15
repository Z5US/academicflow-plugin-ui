import preact from "@preact/preset-vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [preact()],
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        taskpane: "index.html",
      },
    },
  },
  server: {
    port: 3000,
  },
});
