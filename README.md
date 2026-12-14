# Tallgrass

A small set of tools for Pokémon playthroughs. Try it at **[tallgrass.noahpn.dev](https://tallgrass.noahpn.dev)**.

![Jolteon and Magneton compared in FireRed and LeafGreen, with the base stat totals and each stat side by side. A team of six stands in the header.](.github/screenshot.png)

I was replaying the mainline Pokémon games in order, and I'd encounter the same problem over and over again: deciding between Pokémon that played similar roles on my team. In FireRed, it was Jolteon or Magneton. A lot of the other comparison tools out there have strange UIs that are hard to parse, or are packed with features I just don't need.

## Features

- **Compare:** two Pokémon side by side, with every base stat, the base stat total, and which is faster.
- **Stat rankings:** where each Pokémon ranks in the chosen game, for any stat.
- **Games:** every mainline game, from Red and Blue to Legends: Z-A, with the Pokémon, stats, types, and abilities of that game.
- **Forms:** switch between a Pokémon's forms, such as Mega Evolutions and regional forms.
- **Type chart:** every type against every type in the chosen game, and the defensive coverage of any Pokémon.
- **Team:** up to six Pokémon, with the types they are weak to and the types they do not cover. Their sprites stand in the header on every page.
- **Quiz:** guess how much damage an attacking type does to a Pokémon, or which Pokémon has the highest stat.
- **Random:** a random pair, Pokémon, team, or question.
- **Shareable links:** every comparison, type chart, team, and question has its own address.

## How it works

The site is built with Astro and Tailwind CSS, and deployed on Cloudflare Workers. A script downloads the Pokémon data and images from PokéAPI ahead of time, so the site never calls PokéAPI. Pages are rendered on the server, with no client-side JavaScript. The details are in [docs/STACK.md](docs/STACK.md) and [docs/DATA.md](docs/DATA.md).

## Building

| Command           | Result                                             |
| ----------------- | -------------------------------------------------- |
| `pnpm install`    | Installs the dependencies.                         |
| `pnpm dev`        | Serves the site at `http://localhost:4321`.        |
| `pnpm build`      | Checks the types, then builds the site in `dist/`. |
| `pnpm preview`    | Serves the built site in the Cloudflare runtime.   |
| `pnpm run deploy` | Builds the site and publishes it to Cloudflare.    |
| `pnpm data`       | Downloads the data and images from PokéAPI.        |
| `pnpm icons`      | Renders the favicon's PNG and ICO files.           |

Building needs Node, at the version in `.node-version`, and pnpm. Deploying needs a Cloudflare login, from `pnpm exec wrangler login`.

## Credits

Every resource used in this project is listed in [RESOURCES.md](RESOURCES.md).

Pokémon and its names, sprites, and artwork belong to Nintendo, Game Freak, and The Pokémon Company. Tallgrass is a non-commercial fan project.

There's no licence, and I'm not taking contributions.
