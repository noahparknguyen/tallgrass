const files = import.meta.glob("../data/pokemon/*.json");

export async function loadGame(id) {
    const load = files[`../data/pokemon/${id}.json`];
    if (!load) {
        return null;
    }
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
