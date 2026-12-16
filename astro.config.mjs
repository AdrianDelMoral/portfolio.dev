import { defineConfig } from "astro/config"
import tailwind from "@astrojs/tailwind"
import sitemap from "@astrojs/sitemap"
import robotsTxt from "astro-robots-txt"

// https://astro.build/config
export default defineConfig({
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.includes("/components"),
    }),
    robotsTxt({
      policy: [{ userAgent: "*", allow: "/", disallow: ["/components"] }],
    }),
  ],
  site: "https://portfolio-adrian-del-moral.netlify.app/",
  trailingSlash: "ignore",
})
