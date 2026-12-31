import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    }
  },
  base: "./",
  build: {
    outDir: "../watermelon-runtime",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: fileURLToPath(new URL("./src/main.jsx", import.meta.url)),
      name: "CrownOSWatermelonIsland",
      formats: ["es"],
      fileName: () => "watermelon-island.js",
      cssFileName: "watermelon-island"
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true
      }
    }
  }
});
