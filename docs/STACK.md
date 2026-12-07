# Stack

The tools Tallgrass is built with, and why each was chosen.

## Astro

The site is built with [Astro](https://astro.build/). Each `.astro` component keeps its markup, styles and any script in one file, so it is clear where code lives.

Most pages are built ahead of time as static files. The comparison page, which is the home page, is the exception: with over a thousand Pokémon, there are too many pairs to build ahead of time. It is rendered on the server for each request, from the two Pokémon named in the URL. A page opts in to this with `export const prerender = false` ([on-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/)).

The picker is a plain HTML form. Submitting it updates the URL, so comparisons can be shared without any client-side JavaScript.

A URL with no Pokémon in it gets a random pair. The server picks two Pokémon from the game and redirects to their URL. The random button is a plain link to the current game with no Pokémon, so it needs no client-side JavaScript either.

## Tailwind CSS

Styles use [Tailwind CSS](https://tailwindcss.com/), set up with its [Vite plugin](https://tailwindcss.com/docs/installation/framework-guides/astro). Utility classes cover most styles. Colours, fonts and other theme values are defined once in `src/styles/global.css`.

Fonts are set up with [Astro's Fonts API](https://docs.astro.build/en/guides/fonts/) in `astro.config.mjs`. Astro downloads them at build time and serves them from the site, so pages make no requests to Google.

## Cloudflare Workers

The site is deployed to [Cloudflare Workers](https://developers.cloudflare.com/workers/) at `tallgrass.noahpn.dev`, through the [Astro Cloudflare adapter](https://docs.astro.build/en/guides/integrations-guide/cloudflare/). Static files are served as Workers static assets. The comparison page runs in the Worker.

The adapter's two default bindings are turned off in `astro.config.mjs`, since Tallgrass uses neither:

- `session: false` turns off sessions, which would otherwise need a Cloudflare KV namespace.
- `imageService: "compile"` processes images at build time, instead of through the Cloudflare Images binding.

## Data

A Node script downloads the data and images from [PokéAPI](https://pokeapi.co/) ahead of time. It converts images to WebP with [sharp](https://sharp.pixelplumbing.com/), a dev dependency. See [DATA.md](DATA.md).

## Tooling

- **Package manager:** [pnpm](https://pnpm.io/). Dependency build scripts are blocked in `pnpm-workspace.yaml`.
- **Node version:** set in `.node-version`.
