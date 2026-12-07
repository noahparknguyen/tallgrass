# Features

The plan for what Tallgrass does, and what it leaves out.

## Goal

Tallgrass compares two Pokémon side by side. It shows the exact difference in every stat, so a player can choose between two Pokémon that fill the same role on their team.

## The compare page

The compare page is the home page, at `/`. There is no separate intro page, so visitors start on a comparison. A one-line tagline below the header says what the page does, since the name alone does not.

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

A form is listed only if its stats, types or abilities differ from every other listed form. Forms that differ only in looks, such as Pikachu's caps, are left out.

### Main view

The answer, with no scrolling. Never more than two Pokémon: more adds clutter without helping the decision.

1. **Pokémon.** Each side shows the Pokémon's artwork, name, Pokédex number and types, with a search box to change it.
2. **Stat comparison.** One row per base stat: a bar for each Pokémon, with the higher value highlighted. The base stat total follows. Labels are short: HP, Atk, Def, SpA, SpD and Spe, in Fraunces italic. Numbers are in Figtree with tabular figures, since Fraunces' digits vary in width.

### Random pair

- With no Pokémon chosen, the page compares two random Pokémon from the chosen game. A first visit shows a comparison, not empty boxes.
- A random button shows a new random pair in the same game.
- A random pair is kept in the URL like any other comparison, so it can be shared.

### Extras

Optional detail below the main view. Each extra is its own component, added one at a time.

- **Stat panel.** The same stats in a second layout: labels on the left, with one thin bar per Pokémon.
- **Type matchup.** How each Pokémon's types fare against the other's.

## Site-wide

- **Shareable link.** The game and both Pokémon are kept in the URL, so a comparison can be shared, bookmarked or refreshed.
- **Credits page.** Every source is credited, with a note that this is a non-commercial fan project.

## Data

A script downloads the data and images from [PokéAPI](https://pokeapi.co/) ahead of time, so pages never call PokéAPI. The format and the script's rules are in [DATA.md](DATA.md).

## Open questions

- **Type chart.** The type chart changed between generations. To be planned with the type matchup.
- **Other tools.** A table of every Pokémon, and a page per game. Each would be its own page, linked from the header. To be decided once the compare page works.

## Left out

These are left out to keep the site small. Each may be reconsidered later.

- Comparing more than two Pokémon.
- Movesets.
- Where to catch each Pokémon in each game.
- Evolution details.
- A team builder.
