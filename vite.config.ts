import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  root: ".",
  base: "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      onwarn(warning, warn) {
        // Suppress deprecation warnings from dependencies
        if (warning.code === 'DEPRECATED_FEATURE') return;
        if (warning.message?.includes('three-mesh-bvh')) return;
        warn(warning);
      },
    },
  },
  optimizeDeps: {
    exclude: ['three-mesh-bvh'],
  },
});
