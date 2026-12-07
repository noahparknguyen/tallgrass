// Downloads Pokémon data from PokéAPI and builds the site's data files.
// The format and the request rules are in docs/DATA.md.

import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import sharp from "sharp";

const API = "https://pokeapi.co/api/v2/";
const CACHE = ".cache/";
const PAUSE = 250;
const USER_AGENT = "pokemon-data-script";

// Every request the script makes goes through here. Returns the file's bytes,
// from the cache if it was downloaded before, or null if it does not exist.
async function download(url, file) {
    if (existsSync(file)) {
        return readFile(file);
    }

    await sleep(PAUSE);
    const response = await fetch(url, {
        headers: { "User-Agent": USER_AGENT },
    });

    // Not cached, so a later run checks again.
    if (response.status === 404) {
        console.warn(`Not found: ${url}`);
        return null;
    }

    if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}: ${url}`);
    }

    const data = Buffer.from(await response.arrayBuffer());
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, data);
    return data;
}

// Returns a PokéAPI resource, or null if PokéAPI has no such resource yet.
async function get(path) {
    // "pokemon?limit=10000" is cached as "pokemon/limit=10000.json".
    const file = CACHE + "pokeapi/" + path.replace("?", "/") + ".json";
    const data = await download(API + path, file);
    if (!data) {
        return null;
    }
    return JSON.parse(data.toString("utf8"));
}

// Stage 1: download everything.

const list = await get("pokemon?limit=10000");

console.log(`Pokémon and forms: ${list.results.length}`);
const pokemon = [];
for (const { name } of list.results) {
    pokemon.push(await get(`pokemon/${name}`));
}

const speciesNames = new Set(pokemon.map((p) => p.species.name));
console.log(`Species: ${speciesNames.size}`);
const species = [];
for (const name of speciesNames) {
    species.push(await get(`pokemon-species/${name}`));
}

// Only alternate forms need their own resource, for their display names.
const alternates = pokemon.filter((p) => !p.is_default);
console.log(`Alternate forms: ${alternates.length}`);
const forms = [];
for (const p of alternates) {
    forms.push(await get(`pokemon-form/${p.forms[0].name}`));
}

const abilityNames = new Set();
for (const p of pokemon) {
    for (const a of p.abilities) {
        abilityNames.add(a.ability.name);
    }
    for (const past of p.past_abilities) {
        for (const a of past.abilities) {
            if (a.ability) {
                abilityNames.add(a.ability.name);
            }
        }
    }
}
console.log(`Abilities: ${abilityNames.size}`);
const abilities = [];
for (const name of abilityNames) {
    abilities.push(await get(`ability/${name}`));
}

const games = JSON.parse(await readFile("src/data/games.json", "utf8"));
console.log(`Games: ${games.length}`);
const versionGroups = [];
for (const game of games) {
    if (game.id !== "latest") {
        versionGroups.push(await get(`version-group/${game.id}`));
    }
}

// Stage 2: work out each game's values.

// PokéAPI's stat names and Tallgrass's keys, in display order.
const STATS = [
    ["hp", "hp"],
    ["attack", "atk"],
    ["defense", "def"],
    ["special", "spc"],
    ["special-attack", "spa"],
    ["special-defense", "spd"],
    ["speed", "spe"],
];

const speciesByName = new Map(species.map((s) => [s.name, s]));
const formByName = new Map(forms.map((f) => [f.name, f]));
const abilityNameOf = new Map(
    abilities.filter((a) => a).map((a) => [a.name, english(a.names)]),
);

// Builds a name from an ID, for abilities PokéAPI has not published yet:
// "special-order" becomes "Special Order".
function nameFromId(id) {
    return id
        .split("-")
        .map((word) => word[0].toUpperCase() + word.slice(1))
        .join(" ");
}

function english(names) {
    return names.find((n) => n.language.name === "en")?.name;
}

// "https://pokeapi.co/api/v2/generation/6/" is generation 6.
function generationOf(resource) {
    return Number(resource.url.split("/").at(-2));
}

// A past entry holds the values up to and including its generation. Entries
// are applied from newest to oldest, so the oldest entry that still covers
// the game's generation is applied last and wins.
function pastEntries(entries, generation) {
    return entries
        .filter((e) => generationOf(e.generation) >= generation)
        .sort(
            (a, b) => generationOf(b.generation) - generationOf(a.generation),
        );
}

// Returns a Pokémon's types, abilities and stats in a generation.
// Infinity gives the current values.
function valuesIn(p, generation) {
    let types = p.types.map((t) => t.type.name);
    for (const past of pastEntries(p.past_types, generation)) {
        types = past.types.map((t) => t.type.name);
    }

    const slots = {};
    for (const a of p.abilities) {
        slots[a.slot] = a;
    }
    for (const past of pastEntries(p.past_abilities, generation)) {
        for (const a of past.abilities) {
            slots[a.slot] = a;
        }
    }

    const stats = {};
    for (const s of p.stats) {
        stats[s.stat.name] = s.base_stat;
    }
    for (const past of pastEntries(p.past_stats, generation)) {
        for (const s of past.stats) {
            stats[s.stat.name] = s.base_stat;
        }
    }
    // Generation I has one Special stat in place of the two.
    if (generation === 1) {
        delete stats["special-attack"];
        delete stats["special-defense"];
    }

    return {
        types,
        // An empty past ability means the slot did not exist yet.
        abilities: Object.values(slots)
            .filter((a) => a.ability)
            .sort((a, b) => a.slot - b.slot)
            .map((a) => ({
                name:
                    abilityNameOf.get(a.ability.name) ??
                    nameFromId(a.ability.name),
                hidden: a.is_hidden,
            })),
        stats: Object.fromEntries(
            STATS.filter(([stat]) => stat in stats).map(([stat, key]) => [
                key,
                stats[stat],
            ]),
        ),
    };
}

function displayName(p) {
    const speciesName = english(speciesByName.get(p.species.name).names);
    if (p.is_default) {
        return speciesName;
    }
    return english(formByName.get(p.forms[0].name).names) ?? speciesName;
}

function dexOf(p) {
    return speciesByName
        .get(p.species.name)
        .pokedex_numbers.find((n) => n.pokedex.name === "national")
        .entry_number;
}

// A Pokémon is in a game if it has moves there.
function isIn(p, versionGroup) {
    return p.moves.some((m) =>
        m.version_group_details.some(
            (v) => v.version_group.name === versionGroup,
        ),
    );
}

// Forms that only appear as opponents, never on the player's team.
const OPPONENT_ONLY = [
    "raticate-totem-alola",
    "marowak-totem",
    "eternatus-eternamax",
];

// Keep default forms, and other forms only if their values differ from every
// form already kept. PokéAPI lists default forms before all other forms.
const kept = [];
const keptValues = new Map();
for (const p of pokemon) {
    if (OPPONENT_ONLY.includes(p.name)) {
        continue;
    }
    const values = JSON.stringify(valuesIn(p, Infinity));
    const seen = keptValues.get(p.species.name) ?? [];
    if (p.is_default || !seen.includes(values)) {
        kept.push(p);
        keptValues.set(p.species.name, [...seen, values]);
    }
}
kept.sort((a, b) => dexOf(a) - dexOf(b) || a.id - b.id);

const keptForms = kept.filter((p) => !p.is_default).map((p) => p.name);
console.log(`Kept forms (${keptForms.length}): ${keptForms.join(", ")}`);

const generationOfGame = new Map(
    versionGroups.map((v) => [v.name, generationOf(v.generation)]),
);

await mkdir("src/data/pokemon", { recursive: true });
for (const game of games) {
    const latest = game.id === "latest";
    const generation = latest ? Infinity : generationOfGame.get(game.id);
    const inGame = kept.filter((p) => latest || isIn(p, game.id));

    const data = {};
    for (const p of inGame) {
        const values = valuesIn(p, generation);
        data[p.name] = {
            name: displayName(p),
            dex: dexOf(p),
            types: values.types,
            abilities: game.abilities ? values.abilities : [],
            stats: values.stats,
            forms: inGame
                .filter((f) => f.species.name === p.species.name)
                .map((f) => f.name),
        };
    }

    const file = `src/data/pokemon/${game.id}.json`;
    await writeFile(file, JSON.stringify(data, null, 4) + "\n");
    console.log(`${game.name}: ${inGame.length} Pokémon`);
}

// Stage 3: download and convert the images.

// Start empty, so images of removed Pokémon do not linger.
for (const folder of ["public/artwork", "public/sprites"]) {
    await rm(folder, { recursive: true, force: true });
    await mkdir(folder, { recursive: true });
}

console.log(`Images: ${kept.length * 2}`);
for (const p of kept) {
    const artwork = await download(
        p.sprites.other["official-artwork"].front_default,
        `${CACHE}images/artwork/${p.name}.png`,
    );
    if (artwork) {
        await sharp(artwork).webp().toFile(`public/artwork/${p.name}.webp`);
    }

    // Lossless, so the pixels stay exact.
    const sprite = await download(
        p.sprites.front_default,
        `${CACHE}images/sprites/${p.name}.png`,
    );
    if (sprite) {
        await sharp(sprite)
            .webp({ lossless: true })
            .toFile(`public/sprites/${p.name}.webp`);
    }
}

console.log("Done.");
