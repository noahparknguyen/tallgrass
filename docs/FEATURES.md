# Features

The plan for what Tallgrass does, and what it leaves out.

## Goal

Tallgrass compares two Pokémon side by side. It shows the exact difference in every stat, so a player can choose between two Pokémon that fill the same role on their team.

## The compare page

The page has three parts, from top to bottom.

### Game selector

Chooses the game to compare in. The game decides which Pokémon are available and which stats, types and abilities they have.

- The default is the latest data: every Pokémon and form, with current stats.
- Choosing a game shows only that game's Pokémon, with the values they had in that game. For example, Red and Blue shows the 151 Kanto Pokémon, with a single Special stat.
- The selector lists games rather than generations, since some differences are per game. Games released as a pair, such as Red and Blue, are one choice.
- Only mainline games are listed, including Let's Go, Legends: Arceus and Legends: Z-A. Japan-only releases are grouped with their global release: Red and Green with Red and Blue.
- DLC is always included with its base game.
- A game shows every Pokémon usable in it, including through trades, transfers and DLC. A Pokémon never appears in a game released before it.
- Regional forms and Mega Evolutions follow the same rule. For example, Mega Blastoise is absent from Red and Blue.

### Forms

When a chosen Pokémon has other forms, buttons below it switch between them. For example, choosing Blastoise shows a button for Mega Blastoise. Every form is also listed in the search box on its own.

Only forms whose stats, types or abilities differ from the default form are listed. Forms that differ only in looks, such as Pikachu's caps, are left out.

### Main view

The answer, with no scrolling. Never more than two Pokémon: more adds clutter without helping the decision.

1. **Pokémon.** Each side shows the Pokémon's artwork, name, Pokédex number and types, with a search box to change it.
2. **Stat comparison.** One row per base stat: a bar for each Pokémon, with the higher value highlighted. The base stat total follows. Labels are short: HP, Atk, Def, SpA, SpD and Spe, in Fraunces italic. Numbers are in Figtree with tabular figures, since Fraunces' digits vary in width.

### Extras

Optional detail below the main view. Each extra is its own component, added one at a time.

- **Stat panel.** The same stats in a second layout: labels on the left, with one thin bar per Pokémon.
- **Type matchup.** How each Pokémon's types fare against the other's.

## Site-wide

- **Shareable link.** The game and both Pokémon are kept in the URL, so a comparison can be shared, bookmarked or refreshed.
- **Credits page.** Every source is credited, with a note that this is a non-commercial fan project.

## Data

A script downloads everything the site needs from [PokéAPI](https://pokeapi.co/): stats, images, types, abilities and other fields. The site serves its own copy, so pages never call PokéAPI. This follows PokéAPI's fair use policy, which asks users to cache resources locally.

Each Pokémon has two images:

- **Artwork:** a high-quality image, used for most of the site.
- **Sprite:** a small pixel sprite, used where space is tight, such as search results and icons.

The script is run by hand when the data needs updating. It is not part of each build.

### Games

PokéAPI groups games into version groups, such as `red-blue` and `firered-leafgreen`. The script keeps a hand-written list of the mainline version groups and their display names. Everything else comes from PokéAPI.

- **Which Pokémon are in a game.** A Pokémon or form is usable in a game if it has moves for that version group. PokéAPI's Pokédexes are not used, since they only list regional Pokédexes. For example, Mega Blastoise has moves only in the games with Mega Evolution.
- **Which values it has.** Each version group names its generation. Older values are kept per generation in each Pokémon's `past_stats`, `past_types` and `past_abilities` fields.
- **Games without abilities.** Generations I and II, Let's Go, Legends: Arceus and Legends: Z-A have no abilities. The hand-written list marks these games, and abilities are hidden for them.
- **Requests.** PokéAPI rejects Python's default user agent. The script sends its own `User-Agent` header.

## Open questions

- **Type chart.** The type chart changed between generations. To be planned with the type matchup.

## Left out

These are left out to keep the site small. Each may be reconsidered later.

- Comparing more than two Pokémon.
- Movesets.
- Where to catch each Pokémon in each game.
- Evolution details.
- A team builder.
