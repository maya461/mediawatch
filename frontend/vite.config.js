import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy API calls to FastAPI during development
    // So you don't get CORS issues locally
    proxy: {
      "/analyze": "http://localhost:8000",
      "/auth": "http://localhost:8000",
    },
  },
});