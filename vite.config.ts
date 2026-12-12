import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages hosts this repository under /NeuralCallforBPO/.
  base: process.env.GITHUB_ACTIONS ? "/NeuralCallforBPO/" : "/",
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1200,
  },
});
