import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const apiBaseUrl =
    env.VITE_API_BASE_URL?.trim() ||
    env.BACKEND_URL?.trim() ||
    "http://127.0.0.1:8080";

  return {
    plugins: [react()],
    define: {
      __APP_BACKEND_URL__: JSON.stringify(apiBaseUrl)
    },
    server: {
      port: 5173
    }
  };
});
