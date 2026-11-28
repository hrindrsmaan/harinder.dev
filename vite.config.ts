import { fileURLToPath, URL } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // "" prefix loads non-VITE_ vars too. DEEPSEEK_API_KEY is only used by the
  // dev proxy below and is never exposed to client code.
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: {
      // Mirrors the /api/chat location in nginx.conf for local dev.
      proxy: {
        "/api/chat": {
          target: "https://api.deepseek.com",
          changeOrigin: true,
          rewrite: () => "/chat/completions",
          headers: {
            Authorization: `Bearer ${env.DEEPSEEK_API_KEY ?? ""}`,
          },
        },
      },
    },
  };
});
