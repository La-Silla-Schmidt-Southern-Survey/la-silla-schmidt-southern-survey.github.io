import remarkSpecs from "./src/data/remark-specs.mjs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Served from the organisation root, so no `base` is needed.
export default defineConfig({
  markdown: { remarkPlugins: [remarkSpecs] },
  site: "https://ls4.org",
  integrations: [
    sitemap({ filter: (page) => !/\/(styleguide|mockups)\//.test(page) }),
  ],
  redirects: {
    "/about/technical-specifications/": "/about/telescope-and-camera/",
    "/about/partners/team/": "/about/team/",
    "/science/multi-messenger-astronomy/": "/science/multi-messenger/",
    "/science/physics-of-supernovae-and-extragalactic-transients/":
      "/science/stellar-explosions/",
    "/science/galactic-variables-and-transients/":
      "/science/galactic-transients-and-variables/",
    "/survey/pipeline-and-alerts/": "/data/pipeline/",
  },
});
