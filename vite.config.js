import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" deixa o site funcionar na raiz do domínio ou em subpasta.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
