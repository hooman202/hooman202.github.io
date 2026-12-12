import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // The public address of the site. Change this if you move to a custom domain.
  site: "https://hooman202.github.io",
  trailingSlash: "always",
  integrations: [sitemap()],
  // Addresses from the old site that should still work.
  redirects: {
    "/about": "/",
    "/resume": "/cv/",
  },
});
