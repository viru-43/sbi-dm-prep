import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

/** The repo root holds the one .env file shared with the server. */
const repoRoot = fileURLToPath(new URL("../..", import.meta.url));

export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, repoRoot, "");
  const port = Number(process.env.PORT || fileEnv.PORT || 3000);
  const proxy = { "/api": { target: `http://127.0.0.1:${port}`, changeOrigin: false } };
  return {
    plugins: [react()],
    server: { host: "127.0.0.1", port: 5173, proxy },
    preview: { host: "127.0.0.1", port: 4173, proxy },
    test: {
      environment: "jsdom",
      setupFiles: ["./test/setup.ts"],
      include: ["test/**/*.test.{ts,tsx}"],
    },
  };
});
