import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { recover } from "./recover";

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site under /Muskaan/.
  base: command === "build" ? "/Muskaan/" : "/",
  plugins: [recover(),
    react(),
    tailwindcss(),
    {
      name: "csp",
      apply: "build",
      transformIndexHtml: () => [{
        tag: "meta",
        attrs: {
          "http-equiv": "Content-Security-Policy",
          content: "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; frame-src https://www.google.com https://maps.google.com; object-src 'none'; base-uri 'self'; form-action 'self'",
        },
        injectTo: "head-prepend",
      }],
    },
  ],
  server: { port: 5190 },
  build: { rolldownOptions: { input: ["index.html", "treatments/index.html", "book/index.html", "about/index.html", "contact/index.html", "404.html"] } },
}));
