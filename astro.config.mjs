import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

function designSystemDevRoute() {
  return {
    name: "pni-design-system",
    hooks: {
      "astro:config:setup": ({ command, injectRoute }) => {
        if (command !== "dev") {
          return;
        }

        injectRoute({
          pattern: "/design-system",
          entrypoint: "./src/dev/pages/design-system.astro",
        });
      },
    },
  };
}

export default defineConfig({
  site: "https://pni-digital.be",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "nl",
    locales: ["nl", "fr", "en"],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
  integrations: [designSystemDevRoute(), sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },

});