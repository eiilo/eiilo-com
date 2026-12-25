import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { withDate } from "./scripts/lastmod.mjs";

// Static output only: `npm run build` writes plain files to dist/,
// which the GitHub Pages workflow publishes as they are.
export default defineConfig({
  site: "https://eiilo.com",
  trailingSlash: "always",
  integrations: [sitemap({ serialize: withDate({ "/": ["src/content/updates"], "/updates/": ["src/content/updates"] }) })],
  // The blog moved to blog.eiilo.com. These are the addresses it had here.
  redirects: {
    "/blog": "https://blog.eiilo.com/",
    "/blog/announcing-eiilo": "https://blog.eiilo.com/announcing-eiilo/",
  },
});
