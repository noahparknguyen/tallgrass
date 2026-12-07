// @ts-check
import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
    site: "https://tallgrass.noahpn.dev",
    adapter: cloudflare({ imageService: "compile" }),
    session: false,
    vite: {
        plugins: [tailwindcss()],
    },
});
