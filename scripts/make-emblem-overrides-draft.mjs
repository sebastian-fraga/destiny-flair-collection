import { DatabaseSync } from "node:sqlite";
import { readFile, writeFile } from "node:fs/promises";

const EMBLEM_BUCKET = 4274335291;
const FILE = "src/data/emblem-overrides.json";
const MAX_PER_SECTION = 12;
const SECTIONS_PER_PAGE = 5;
const WRITE = process.argv.includes("--write");

// Prioridad explícita. Edita esta tabla: fuente del manifest -> sección.
// "" = sin sección (cae en "Otros"). El orden de las filas decide la prioridad.
const SOURCE_TO_SECTION = [
    ["Abastecedora de guardianes", ""],
    ["El Rey de los Poseídos", "El Rey de los Poseídos"],
    ["Era de triunfo", "Era de Triunfo"],
    ["Desconocido", ""],
    ["Aventura", ""],
    ["Crisol", ""],
    ["Armero", ""],
    ["Incursión rediseñada", ""],
    ["Comerciante de la Nueva Monarquía", ""],
    ["Comerciante de la Órbita Muerta", ""],
    ["Comerciante de la Secta Guerra Futura", ""],
    ["Caída del Rey", ""],
    ["Los Señores de Hierro", "Los Señores de Hierro"],
    ["Pruebas de Osiris", ""],
    ["Asalto", ""],
    ["Eververso", "Eververso"],
    ["Lord Saladino", ""],
    ["Polvo de plata", ""],
    ["Momentos de triunfo del año 2", ""],
    ["Presidio de los Ancianos", ""],
    ["Criptarca", ""],
    ["Desafío de los Ancianos", ""],
    ["Estandarte de Hierro", ""],
    ["LA IRA DE LA REINA", ""],
    ["Vanguardia de cazadores", ""],
    ["Carreras de Colibríes", ""],
    ["Dobles Escarlata", ""],
    ["El Castigo de Crota", ""],
    ["El fin de Crota", ""],
    ["El Océano de las Tormentas", ""],
    ["La furia de las máquinas", ""],
    ["Trae un amigo", ""],
    ["Vanguardia de titanes", ""],
];

const EMPTY_FIELDS = {
    sources: [],
    obtainable: null,
    note: "",
    order: null,
};

const db = new DatabaseSync(".cache/world-es.sqlite", { readOnly: true });
const parse = (row) => JSON.parse(String(row.json));
const sourceName = new Map(
    db
        .prepare("SELECT json FROM DestinyRewardSourceDefinition")
        .all()
        .map(parse)
        .map((s) => [s.sourceHash, s.sourceName]),
);
const emblems = db
    .prepare("SELECT json FROM DestinyInventoryItemDefinition")
    .all()
    .map(parse)
    .filter((i) => i.bucketTypeHash === EMBLEM_BUCKET && i.icon && i.secondaryIcon);

let overrides = {};
try {
    overrides = JSON.parse(await readFile(FILE, "utf8"));
} catch {
    console.log("(sin emblem-overrides.json)");
}

const sectionFor = (names) => {
    for (const [source, section] of SOURCE_TO_SECTION) {
        if (names.includes(source)) return section;
    }
    return "";
};

const bySource = new Map();
const bySection = new Map();
let nuevos = 0;
let completados = 0;
let sinSeccion = 0;

for (const item of emblems) {
    const names = [
        ...new Set((item.sourceHashes ?? []).map((h) => sourceName.get(h)).filter(Boolean)),
    ];
    const section = sectionFor(names);

    const primary = SOURCE_TO_SECTION.find(([source]) => names.includes(source))?.[0] ?? "(sin fuente en el mapeo)";
    const key = `${primary} -> ${section || "(Otros)"}`;
    bySource.set(key, (bySource.get(key) ?? 0) + 1);
    if (section) bySection.set(section, (bySection.get(section) ?? 0) + 1);
    else sinSeccion++;

    const hash = String(item.itemHash);
    const existente = overrides[hash];

    if (!existente) {
        const entry = { name: item.itemName, ...structuredClone(EMPTY_FIELDS) };
        if (section) entry.section = section;
        overrides[hash] = entry;
        nuevos++;
        continue;
    }

    let cambio = false;
    if (!("name" in existente)) {
        existente.name = item.itemName;
        cambio = true;
    }
    for (const [campo, vacio] of Object.entries(EMPTY_FIELDS)) {
        if (!(campo in existente)) {
            existente[campo] = structuredClone(vacio);
            cambio = true;
        }
    }
    if (section && !("section" in existente)) {
        existente.section = section;
        cambio = true;
    }
    if (cambio) completados++;
}

const totalSections = bySection.size + (sinSeccion ? 1 : 0);
const bloques =
    [...bySection.values()].reduce((sum, n) => sum + Math.ceil(n / MAX_PER_SECTION), 0) +
    Math.ceil(sinSeccion / MAX_PER_SECTION);

console.log("=== BORRADOR DE OVERRIDES DE EMBLEMAS ===");
console.log("Modo:", WRITE ? "escritura (--write)" : "dry-run (no escribe)");
console.log("Emblemas:", emblems.length);
console.log("\nFuente -> sección -> cantidad (según prioridad de SOURCE_TO_SECTION):");
for (const [key, count] of [...bySource.entries()].sort((a, b) => b[1] - a[1])) {
    console.log(`  ${key} | ${count}`);
}
console.log("\nSecciones con nombre:");
for (const [name, count] of [...bySection.entries()].sort((a, b) => b[1] - a[1])) {
    console.log(`  ${name} | ${count}`);
}
console.log(`  (Otros) | ${sinSeccion}`);
console.log("\nResumen:");
console.log("  secciones:", totalSections);
console.log("  bloques (max 12):", bloques);
console.log("  páginas (5 bloques):", Math.ceil(bloques / SECTIONS_PER_PAGE));
console.log(`  entradas nuevas: ${nuevos} | completadas: ${completados}`);
console.log("  sin sección (clave ausente):", sinSeccion);

if (WRITE) {
    await writeFile(FILE, JSON.stringify(overrides, null, 2));
    console.log(`\nGuardado en ${FILE}`);
} else {
    console.log("\nNo se escribió nada. Usa --write para guardar.");
}
