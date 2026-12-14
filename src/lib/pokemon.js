import types from "../data/types.json";

/**
 * @typedef {object} Pokemon
 * @property {string} name
 * @property {number} dex
 * @property {string[]} types
 * @property {{ name: string, hidden: boolean }[]} abilities
 * @property {Record<string, number>} stats
 * @property {string[]} forms
 */

/** @type {Record<string, Record<string, Record<string, number>>>} */
export const charts = types;

/** @type {Record<string, { short: string, full: string }>} */
export const statNames = {
    hp: { short: "HP", full: "HP" },
    atk: { short: "Atk", full: "Attack" },
    def: { short: "Def", full: "Defense" },
    spa: { short: "SpA", full: "Special Attack" },
    spd: { short: "SpD", full: "Special Defense" },
    spc: { short: "Spc", full: "Special" },
    spe: { short: "Spe", full: "Speed" },
};

const files = import.meta.glob("../data/pokemon/*.json");

/** @returns {Promise<Record<string, Pokemon>>} */
export async function loadGame(id) {
    const load = files[`../data/pokemon/${id}.json`];
    return (await load()).default;
}

export function pickRandom(pokemon, count) {
    const ids = Object.keys(pokemon);
    // A set ignores repeats, so no Pokémon is picked twice.
    const picked = new Set();
    while (picked.size < count) {
        picked.add(ids[Math.floor(Math.random() * ids.length)]);
    }
    return [...picked];
}

function simplify(text) {
    return text
        .normalize("NFD")
        .replace(/[^a-z0-9]/gi, "")
        .toLowerCase();
}

function search(pokemon, query) {
    const wanted = simplify(query);
    if (wanted === "") {
        return [];
    }
    const keys = (id) => [simplify(id), simplify(pokemon[id].name)];
    const matches = Object.keys(pokemon).filter((id) =>
        keys(id).some((key) => key.includes(wanted)),
    );
    const exact = matches.filter((id) => keys(id).includes(wanted));
    return exact.length > 0 ? exact : matches;
}

/** @returns {{ query: string, pokemon: Pokemon | null, ids: string[] }} */
export function findPokemon(pokemon, text) {
    const query = text?.trim() ?? "";
    if (Object.hasOwn(pokemon, query)) {
        return { query, pokemon: pokemon[query], ids: [] };
    }
    return { query, pokemon: null, ids: search(pokemon, query) };
}

const matchLimit = 10;

export function listMatches(pokemon, ids, link) {
    const names = ids.map((id) => pokemon[id].name);
    return ids.slice(0, matchLimit).map((id) => {
        const name = pokemon[id].name;
        const unique = names.indexOf(name) === names.lastIndexOf(name);
        return { name: unique ? name : `${name} (${id})`, href: link(id) };
    });
}

export function searchNote(result, inGame) {
    if (result.pokemon || result.query === "") {
        return null;
    }
    if (result.ids.length === 0) {
        return `No match for “${result.query}”${inGame}.`;
    }
    if (result.ids.length > matchLimit) {
        return `${result.ids.length} matches. Type more to narrow them down.`;
    }
    return null;
}

export function percentBeaten(pokemon, stat, value) {
    const values = Object.values(pokemon).map((p) => p.stats[stat]);
    const beaten = values.filter((other) => other < value);
    return Math.floor((beaten.length / values.length) * 100);
}

export function ranking(pokemon, stat, id) {
    const value = (name) => pokemon[name].stats[stat];
    // Sorting keeps ties in order, so the Pokémon goes first to lead its ties.
    const ids = [id, ...Object.keys(pokemon).filter((other) => other !== id)];
    ids.sort((x, y) => value(y) - value(x));
    const start = Math.max(0, ids.indexOf(id) - 9);
    return ids.slice(start, start + 10).map((listed) => ({
        id: listed,
        name: pokemon[listed].name,
        value: value(listed),
        rank: ids.findIndex((other) => value(other) === value(listed)) + 1,
    }));
}

export function defences(game, types) {
    const chart = charts[game];
    /** @type {Record<string, number>} */
    const multipliers = {};
    for (const attacker of Object.keys(chart)) {
        multipliers[attacker] = types.reduce(
            (product, defender) => product * (chart[attacker][defender] ?? 1),
            1,
        );
    }
    return multipliers;
}

/**
 * @param {string} game
 * @param {Record<string, string[]>} defenders
 * @param {number[]} multipliers
 */
export function pickMatchup(game, defenders, multipliers) {
    // Over half of all matchups are normal damage, so the multiplier is picked first.
    const wanted = multipliers[Math.floor(Math.random() * multipliers.length)];
    let defend, attackers;
    do {
        [defend] = pickRandom(defenders, 1);
        const taken = defences(game, defenders[defend]);
        attackers = Object.keys(taken).filter((type) => taken[type] === wanted);
    } while (attackers.length === 0);
    const attack = attackers[Math.floor(Math.random() * attackers.length)];
    return { attack, defend };
}
