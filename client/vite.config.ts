import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Any request to /api/* from the client gets forwarded to Express
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
});