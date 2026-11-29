import { DatabaseSync } from "node:sqlite";
import { mkdir, writeFile, readFile } from "node:fs/promises";

const EMBLEM_BUCKET = 4274335291;
const OUT_DIR = "src/data";
const OVERRIDES_FILE = `${OUT_DIR}/emblem-overrides.json`;

const RARITY_ORDER = [
    "Excepcional",
    "Leyenda",
    "Peculiar",
    "Poco común",
    "Común",
];

const db = new DatabaseSync(".cache/world-es.sqlite", { readOnly: true });
const parse = (row) => JSON.parse(String(row.json));

let overrides = {};
try {
    overrides = JSON.parse(
        await readFile(OVERRIDES_FILE, "utf8"),
    );
} catch {
    console.log(`(sin ${OVERRIDES_FILE})`);
}

const items = db
    .prepare("SELECT json FROM DestinyInventoryItemDefinition")
    .all()
    .map(parse);

const emblems = [];
let ocultos = 0;
let sinIcon = 0;
let sinBanner = 0;
let conOverrides = 0;

for (const item of items) {
    if (item.bucketTypeHash !== EMBLEM_BUCKET) continue;

    const override = overrides[item.itemHash];

    if (override?.hidden === true) {
        ocultos++;
        continue;
    }

    if (!item.icon) {
        sinIcon++;
        console.log(
            `  (sin icono) ${item.itemHash} | ${item.itemName}`,
        );
        continue;
    }

    if (!item.secondaryIcon) {
        sinBanner++;
        console.log(
            `  (sin banner) ${item.itemHash} | ${item.itemName}`,
        );
        continue;
    }

    const emblem = {
        hash: item.itemHash,
        name: item.itemName,
        icon: item.icon,
        header: item.secondaryIcon,
        tier: item.tierTypeName,
        section:
            typeof override?.section === "string"
                ? override.section.trim()
                : "",
        order:
            typeof override?.order === "number" && Number.isFinite(override.order)
                ? override.order
                : null,
    };

    if (override) {
        conOverrides++;

        if (override.sources !== undefined) emblem.sources = override.sources;
        if (override.obtainable !== undefined)
            emblem.obtainable = override.obtainable;
        if (override.note !== undefined) emblem.note = override.note;
    }

    emblems.push(emblem);
}

const rankOf = (tier) => {
    const index = RARITY_ORDER.indexOf(tier);
    return index === -1 ? RARITY_ORDER.length : index;
};

emblems.sort(
    (a, b) =>
        rankOf(a.tier) - rankOf(b.tier) ||
        a.name.localeCompare(b.name, "es") ||
        a.hash - b.hash,
);

const porRareza = {};
for (const e of emblems)
    porRareza[e.tier] = (porRareza[e.tier] ?? 0) + 1;

const conSources = emblems.filter((e) => e.sources !== undefined).length;
const conObtainable = emblems.filter((e) => e.obtainable !== undefined).length;
const conNote = emblems.filter((e) => e.note !== undefined).length;
const conSection = emblems.filter((e) => e.section !== "").length;
const conOrder = emblems.filter((e) => e.order !== null).length;

const NUMERALS = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"],
    [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"],
    [4, "IV"], [1, "I"],
];
function toRoman(n) {
    let result = "";
    let rest = n;
    for (const [value, symbol] of NUMERALS) {
        while (rest >= value) {
            result += symbol;
            rest -= value;
        }
    }
    return result;
}
const sectionCounts = {};
for (const e of emblems) {
    const key = e.section || "Otros";
    sectionCounts[key] = (sectionCounts[key] ?? 0) + 1;
}
const titles = [];
for (const name of Object.keys(sectionCounts).sort((a, b) => a.localeCompare(b, "es"))) {
    for (let i = 0; i < sectionCounts[name]; i += 12) {
        const part = i / 12 + 1;
        titles.push(part === 1 ? name : `${name} ${toRoman(part)}`);
    }
}
const duplicatedTitles = [...new Set(titles.filter((t, i) => titles.indexOf(t) !== i))];

console.log("Emblemas guardados:", emblems.length);
console.log("Ocultos por hidden:", ocultos);
console.log("Sin icono:", sinIcon);
console.log("Sin banner:", sinBanner);
console.log("Con overrides aplicados:", conOverrides);
console.log("Por rareza:", porRareza);
console.log(
    "Campos opcionales presentes -> sources:",
    conSources,
    "| obtainable:",
    conObtainable,
    "| note:",
    conNote,
);
console.log("Con sección:", conSection, "| con order:", conOrder);
if (duplicatedTitles.length > 0) {
    console.warn("Títulos de bloque duplicados:", duplicatedTitles);
} else {
    console.log("Títulos de bloque: sin duplicados");
}

await mkdir(OUT_DIR, { recursive: true });
await writeFile(`${OUT_DIR}/emblems.json`, JSON.stringify(emblems, null, 2));
console.log(`Guardado en ${OUT_DIR}/emblems.json`);
