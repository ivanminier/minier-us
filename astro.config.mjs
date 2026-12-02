// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://minier.us",
  devToolbar: { enabled: false },
  integrations: [
    sitemap({ filter: (page) => !page.includes("/resume-onepage") }),
  ],
  compressHTML: true,
  build: {
    inlineStylesheets: "auto",
  },
});
