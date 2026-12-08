import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  input: ["index.html", "writing/what-comes-after-physical-ai/index.html"],
  plugins: [react(), tailwindcss()],
  base: process.env.BASE_PATH || "/",
});
