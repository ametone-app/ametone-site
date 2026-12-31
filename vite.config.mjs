import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// SITE_BASE is "/" at the domain and "/<repo>/" on GitHub Pages without one.
export default defineConfig({
  base: process.env.SITE_BASE ?? "/",
  plugins: [react(), tailwindcss()],
  build: { assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
  ssr: { noExternal: ["my-you-eye", "lucide-react"] },
});
