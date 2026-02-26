import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import router from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), router(), react()],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
