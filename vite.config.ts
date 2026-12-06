import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { sitePlugin } from "./build/site-plugin";

export default defineConfig({
  plugins: [react(), sitePlugin({ budgetKb: 130 })],
  build: {
    target: "es2022",
    rollupOptions: {
      output: {
        // Long-lived vendor chunk: app deploys don't invalidate the React cache.
        manualChunks: { react: ["react", "react-dom", "react-router"] },
      },
    },
  },
});
