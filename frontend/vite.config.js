import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import legacy from "@vitejs/plugin-legacy";
import API from "./src/call_api/BaseURL";

export default defineConfig({
  plugins: [
    react({
      jsxImportSource: "@emotion/react",
      babel: {
        plugins: ["@emotion/babel-plugin"],
      },
    }),
    legacy({
      targets: ["defaults", "not IE 11"],
    }),
  ],
  optimizeDeps: {
    include: [
      "@emotion/react",
      "@emotion/styled",
      "swiper/react",
      "swiper",
      "react-leaflet",
    ],
  },
  base: API.routerLink || "/", // Ensure `routerLink` is correctly defined
  resolve: {
    alias: {}, // Add aliases if needed
  },
});
