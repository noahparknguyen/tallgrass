// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
    site: "https://tallgrass.noahpn.dev",
    adapter: cloudflare({ imageService: "compile" }),
    session: false,
    trailingSlash: "never",
    build: {
        format: "file",
    },
    vite: {
        plugins: [tailwindcss()],
    },
    fonts: [
        {
            name: "Fraunces",
            cssVariable: "--font-fraunces",
            provider: fontProviders.google(),
            weights: ["400 700"],
            styles: ["normal", "italic"],
            subsets: ["latin"],
            display: "optional",
            fallbacks: ["serif"],
        },
        {
            name: "Figtree",
            cssVariable: "--font-figtree",
            provider: fontProviders.google(),
            weights: ["400 600"],
            styles: ["normal"],
            subsets: ["latin"],
            display: "optional",
            fallbacks: ["sans-serif"],
        },
    ],
});
