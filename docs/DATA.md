# Data

How Tallgrass stores its Pokémon data, and how the script builds it.

The script does the hard work, so the site's code only looks things up.

## Names

Every Pokémon and form is identified by its PokéAPI name, such as `blastoise`, `blastoise-mega` or `raichu-alola`. The same name is used in the URL, as the key in the data, and as the image file name.

Pokédex numbers are not used as identifiers, since forms share their Pokémon's number. A few default Pokémon have a form in their name, such as `deoxys-normal`.

## Layout

```
src/data/
    games.json              hand-written: the list of games
    pokemon/latest.json     generated: one file per game
    types.json              generated: the type chart for each game
    sprites.json            generated: the empty space below each sprite
    pokemon/red-blue.json
public/
    artwork/blastoise-mega.webp
    sprites/blastoise-mega.webp
```

## Games

`src/data/games.json` is the one hand-written file. The script reads it to know what to download. The site reads it to build the game selector.

```json
[
    { "id": "latest", "name": "Latest games", "abilities": true },
    { "id": "red-blue", "name": "Red and Blue", "abilities": false }
]
```

- `id`: the PokéAPI version group, also used as the game's file name. `latest` is the default view: every Pokémon, with current values.
- `name`: the name shown in the game selector.
- `abilities`: whether the game has abilities. PokéAPI does not record this.

The order of the list is the order of the game selector. The first game is the default, so `latest` stays first. Each game's generation comes from PokéAPI.

Only mainline games are listed. Japan-only releases are left out, since they share data with their global release. DLC Pokémon are recorded under their base game's version group.

## Pokémon

Each game has one file in `src/data/pokemon/`, named after its `id`. It holds every Pokémon usable in that game, keyed by name, with that game's values.

These files are generated. They are not edited or formatted by hand, since the script would undo it. Running `pnpm data` restores them.

```json
{
    "blastoise-mega": {
        "name": "Mega Blastoise",
        "dex": 9,
        "types": ["water"],
        "abilities": [{ "name": "Mega Launcher", "hidden": false }],
        "stats": {
            "hp": 79,
            "atk": 103,
            "def": 120,
            "spa": 135,
            "spd": 115,
            "spe": 78
        },
        "forms": ["blastoise", "blastoise-mega"]
    }
}
```

- `name`: the display name, from PokéAPI. Forms have full names, such as "Mega Blastoise".
- `dex`: the National Pokédex number.
- `types`: lowercase type IDs, such as `water`.
- `abilities`: display names, with whether each is a hidden ability. Empty in games without abilities, and for a Pokémon with none listed in PokéAPI.
- `stats`: the base stats that exist in that game, in display order. Generation I uses `spc` in place of `spa` and `spd`. The total is not stored.
- `forms`: every form of the Pokémon in that game, including itself, in the same order on each. A form is included only if its stats, types, or abilities differ from every other form included, so Minior's seven identical cores appear once.

The same Pokémon is repeated across game files. This keeps each lookup to a single file.

## Types

`src/data/types.json` holds the type chart for each game, keyed by the game's `id`. Each chart maps an attacking type to the defending types it does not hit for normal damage.

```json
{
    "red-blue": {
        "ghost": { "ghost": 2, "normal": 0, "psychic": 0 }
    }
}
```

- A missing pair means normal damage, 1×.
- A chart only has the types that exist in its game. Generation I has no Dark or Steel, and Generations I to V have no Fairy.
- Stellar, Unknown, and Shadow are left out, since no Pokémon has them as a type in a mainline battle.
- The site multiplies the values for each of a Pokémon's types. Electric against Water and Flying is 2 × 2 = 4×.

## How the script decides

- **Which Pokémon are in a game.** A Pokémon or form is in a game if it has moves for that version group. PokéAPI's Pokédexes are not used, since they only list regional Pokédexes.
- **Opponent-only forms.** Some forms have moves only because players battle them, such as Totem Raticate and Eternamax Eternatus. The script leaves out a hand-written list of these.
- **Which values it has.** Current values come from each Pokémon's `stats`, `types` and `abilities`. Older values come from `past_stats`, `past_types` and `past_abilities`.
    - A past entry holds the values a Pokémon had up to and including its generation. Electrode's Generation VI entry gives Speed 140 for every game up to Generation VI.
    - For each stat, type list, and ability slot, the script uses the earliest past entry at or after the game's generation. Without one, it uses the current value.
    - A past ability can be empty, meaning the slot did not exist yet. Clefairy's hidden ability slot is empty up to Generation IV.
- **Which type chart a game has.** Current matchups come from each type's `damage_relations`. Older matchups come from `past_damage_relations`, chosen the same way as past stats.
    - Only the attacking side is read: `double_damage_to`, `half_damage_to`, and `no_damage_to`. PokéAPI records every matchup on both types, so the defending side would repeat it.

## Images

Each Pokémon and form has two images, shared by every game:

- **Artwork:** PokéAPI's official artwork, converted to WebP at its original size.
- **Sprite:** PokéAPI's default sprite, converted to lossless WebP. The site displays it with `image-rendering: pixelated`, so it stays sharp when scaled up.

Sprites have different amounts of empty space below the Pokémon. `src/data/sprites.json` holds the number of empty pixel rows for each one, so the header can stand every Pokémon on the grass.

Images are downloaded from PokéAPI's [sprites repository](https://github.com/PokeAPI/sprites) on GitHub, using the URLs in each Pokémon's data. They are converted with [sharp](https://sharp.pixelplumbing.com/): artwork at sharp's default WebP quality, sprites lossless.

The script empties `public/artwork/` and `public/sprites/` and converts every image on each run, so images of removed Pokémon never linger. Conversion gives the same output each time, so unchanged images do not show up in git.

## Requests

The script follows PokéAPI's [fair use policy](https://github.com/PokeAPI/pokeapi.co/blob/master/src/content/docs/v2/index.mdx). The policy asks users to cache resources locally and to limit how often they make requests.

- **One request at a time,** with a pause between requests. Image downloads follow the same rules, since they all go through the script's `download()` function.
- **Every response is cached on disk,** in `.cache/`. A request is made only if its response is not already cached, so running the script again does not download everything again. The cache is not committed. Deleting it makes the next run download fresh data.
- **No retries.** On a failed request, the script stops and reports the error.
- **Missing resources are skipped.** PokéAPI sometimes lists a resource before publishing it, such as the Special Order ability. On a 404, the script warns and carries on, without caching the result. The ability's name is built from its ID until PokéAPI publishes it. An image with no URL, such as for some of Koraidon's forms, is skipped the same way.
- **GET requests only,** with no query strings other than `limit` and `offset`. Other requests are blocked by PokéAPI.
- **A generic `User-Agent` header is sent,** with no names or links. PokéAPI rejects some default user agents, such as Python's.

The script is `scripts/data.js`, run with `pnpm data` when the data needs updating. It is not part of each build.
