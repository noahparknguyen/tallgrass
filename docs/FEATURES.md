# Features

The plan for what Tallgrass does, and what it leaves out.

## Goal

Tallgrass compares two Pokémon side by side. It shows the exact difference in every stat, so a player can choose between two Pokémon that fill the same role on their team.

## Core features

1. **Two Pokémon, side by side.** Never more than two. More adds clutter without helping the decision.
2. **Picker.** Each side has a search box to choose a Pokémon by name.
3. **Stat comparison.** Each base stat is shown as a bar, with the difference between the two Pokémon called out. The base stat total is shown as well.
4. **Basic details.** Each Pokémon shows its image, types and abilities.
5. **Shareable link.** The two chosen Pokémon are kept in the URL, so a comparison can be shared, bookmarked or refreshed.
6. **Every generation.** All Pokémon from every generation are included.
7. **Credits page.** Every source is credited, with a note that this is a non-commercial fan project.

## Data

A script downloads everything the site needs from [PokéAPI](https://pokeapi.co/): stats, images, types, abilities and other fields. The site serves its own copy, so pages never call PokéAPI. This follows PokéAPI's fair use policy, which asks users to cache resources locally.

Each Pokémon has two images:

- **Artwork:** a high-quality image, used for most of the site.
- **Sprite:** a small pixel sprite, used where space is tight, such as search results and icons.

The script is run by hand when the data needs updating. It is not part of each build.

## Open questions

- **Generation differences.** Stats, types and abilities differ between generations. How Tallgrass handles this is undecided.
    - Generation I has a single Special stat.
    - A few Pokémon have their base stats changed in later generations.
    - Some types are added in later generations, such as Fairy.
    - PokéAPI keeps the older values in the `past_stats`, `past_types` and `past_abilities` fields of each Pokémon.
- **Type matchups.** Undecided until generation differences are settled, since the type chart also changed between generations.

## Left out

These are left out to keep the site small. Each may be reconsidered later.

- Comparing more than two Pokémon.
- Movesets.
- Where to catch each Pokémon in each game.
- Evolution details.
- A team builder.
