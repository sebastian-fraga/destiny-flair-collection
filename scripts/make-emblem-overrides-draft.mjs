import { DatabaseSync } from "node:sqlite";
import { readFile, writeFile } from "node:fs/promises";

const EMBLEM_BUCKET = 4274335291;
const OUT_DIR = "src/data";
const FILE = `${OUT_DIR}/emblem-overrides.json`;
const WRITE = process.argv.includes("--write");

const db = new DatabaseSync(".cache/world-es.sqlite", { readOnly: true });
const items = db
    .prepare("SELECT json FROM DestinyInventoryItemDefinition")
    .all()
    .map((row) => JSON.parse(String(row.json)));

let overrides = {};
try {
    overrides = JSON.parse(await readFile(FILE, "utf8"));
} catch {
    console.log("(sin emblem-overrides.json)");
}

const EMPTY_FIELDS = {
    sources: [],
    obtainable: null,
    note: "",
    section: "",
    order: null,
};

let agregados = 0;
let completados = 0;
let totales = 0;

for (const item of items) {
    if (item.bucketTypeHash !== EMBLEM_BUCKET) continue;
    if (!item.icon || !item.secondaryIcon) continue;

    totales++;
    const existente = overrides[String(item.itemHash)];

    if (!existente) {
        overrides[String(item.itemHash)] = {
            name: item.itemName,
            ...structuredClone(EMPTY_FIELDS),
        };
        agregados++;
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
    if (cambio) completados++;
}

console.log(
    `Emblemas: ${totales} | Nuevos: ${agregados} | Actualizados con campos nuevos: ${completados}`,
);
console.log(`Modo: ${WRITE ? "escritura (--write)" : "dry-run (no escribe)"}`);

if (WRITE) {
    await writeFile(FILE, JSON.stringify(overrides, null, 2));
    console.log(`Guardado en ${FILE}`);
} else {
    console.log("No se escribió nada. Usa --write para guardar.");
}
