import { loadEnvFile } from "node:process";
import { defineConfig } from "vitest/config";

// O next start não lê o .env.development; aqui ele chega ao servidor e aos testes.
loadEnvFile(".env.development");

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/servidor.js",
  },
});
