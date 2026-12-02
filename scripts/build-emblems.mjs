import { DatabaseSync } from "node:sqlite";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { calculateEmblemColors, MISMATCH_THRESHOLD } from "./emblem-color.mjs";

const EMBLEM_BUCKET = 4274335291;
const OUT_DIR = "src/data";
const OVERRIDES_FILE = `${OUT_DIR}/emblem-overrides.json`;
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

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
    overrides = JSON.parse(await readFile(OVERRIDES_FILE, "utf8"));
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
        console.log(`  (sin icono) ${item.itemHash} | ${item.itemName}`);
        continue;
    }

    if (!item.secondaryIcon) {
        sinBanner++;
        console.log(`  (sin banner) ${item.itemHash} | ${item.itemName}`);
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
            typeof override?.order === "number" &&
            Number.isFinite(override.order)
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

// --- Color de cada emblema (marco exterior del tooltip) ---
// Un override manual con `color` ("#rrggbb") tiene prioridad y evita
// descargar las imágenes de ese emblema. El resto se muestrea del borde
// del ícono y del banner.
const manualColorOf = (emblem) => {
    const value = overrides[emblem.hash]?.color;
    if (value === undefined) return null;

    if (typeof value === "string" && HEX_COLOR.test(value)) {
        return value.toLowerCase();
    }

    console.warn(
        `  (color inválido en overrides, se ignora) ${emblem.hash} | ${emblem.name}: ${JSON.stringify(value)}`,
    );
    return null;
};

const toSample = emblems.filter((emblem) => manualColorOf(emblem) === null);
const sampled = await calculateEmblemColors(toSample);

let colorManual = 0;
let colorMuestreado = 0;
let sinColor = 0;
const desparejos = [];

for (const emblem of emblems) {
    const manual = manualColorOf(emblem);

    if (manual !== null) {
        emblem.color = manual;
        colorManual++;
        continue;
    }

    const result = sampled.get(emblem.hash);

    if (!result) {
        sinColor++;
        continue;
    }

    emblem.color = result.color;
    colorMuestreado++;

    if (result.mismatch > MISMATCH_THRESHOLD) {
        desparejos.push({
            hash: emblem.hash,
            name: emblem.name,
            color: result.color,
            mismatch: result.mismatch,
        });
    }
}

desparejos.sort((a, b) => b.mismatch - a.mismatch);

const porRareza = {};
for (const e of emblems) porRareza[e.tier] = (porRareza[e.tier] ?? 0) + 1;

const conSources = emblems.filter((e) => e.sources !== undefined).length;
const conObtainable = emblems.filter((e) => e.obtainable !== undefined).length;
const conNote = emblems.filter((e) => e.note !== undefined).length;
const conSection = emblems.filter((e) => e.section !== "").length;
const conOrder = emblems.filter((e) => e.order !== null).length;

const NUMERALS = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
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
for (const name of Object.keys(sectionCounts).sort((a, b) =>
    a.localeCompare(b, "es"),
)) {
    for (let i = 0; i < sectionCounts[name]; i += 12) {
        const part = i / 12 + 1;
        titles.push(part === 1 ? name : `${name} ${toRoman(part)}`);
    }
}
const duplicatedTitles = [
    ...new Set(titles.filter((t, i) => titles.indexOf(t) !== i)),
];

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
console.log(
    "Color -> muestreado:",
    colorMuestreado,
    "| manual (override):",
    colorManual,
    "| sin color:",
    sinColor,
);
if (desparejos.length > 0) {
    console.warn(
        `Borde de ícono y banner distintos (distancia > ${MISMATCH_THRESHOLD}): ${desparejos.length}`,
    );
    for (const d of desparejos.slice(0, 15)) {
        console.warn(
            `  ${d.hash} | ${d.name} | ${d.color} | distancia ${d.mismatch.toFixed(0)}`,
        );
    }
    if (desparejos.length > 15) {
        console.warn(`  ... y ${desparejos.length - 15} más`);
    }
} else {
    console.log("Bordes de ícono y banner: sin diferencias grandes");
}
if (duplicatedTitles.length > 0) {
    console.warn("Títulos de bloque duplicados:", duplicatedTitles);
} else {
    console.log("Títulos de bloque: sin duplicados");
}

await mkdir(OUT_DIR, { recursive: true });
await writeFile(`${OUT_DIR}/emblems.json`, JSON.stringify(emblems, null, 2));
console.log(`Guardado en ${OUT_DIR}/emblems.json`);
