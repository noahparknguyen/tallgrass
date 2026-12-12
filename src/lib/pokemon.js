import charts from "../data/types.json";

const files = import.meta.glob("../data/pokemon/*.json");

export async function loadGame(id) {
    const load = files[`../data/pokemon/${id}.json`];
    return (await load()).default;
}

function randomName(names) {
    return names[Math.floor(Math.random() * names.length)];
}

export function randomPair(pokemon) {
    const names = Object.keys(pokemon);
    const a = randomName(names);
    let b = randomName(names);
    while (b === a) {
        b = randomName(names);
    }
    return [a, b];
}

function simplify(text) {
    return text
        .normalize("NFD")
        .replace(/[^a-z0-9]/gi, "")
        .toLowerCase();
}

export function search(pokemon, query) {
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
    const multipliers = {};
    for (const attacker of Object.keys(chart)) {
        multipliers[attacker] = types.reduce(
            (product, defender) => product * (chart[attacker][defender] ?? 1),
            1,
        );
    }
    return multipliers;
}
