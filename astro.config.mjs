import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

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
  integrations: [
    designSystemDevRoute(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});