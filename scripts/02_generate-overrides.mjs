/**
 * Destiny Overrides Generator
 *
 * Generates and updates the metadata override files for Destiny emblems
 * or shaders using the selected language's SQLite database.
 *
 * New items are added with default metadata fields. Existing items are
 * updated only when required fields are missing.
 *
 * All changes are previewed by default. Use --write to save the changes.
 *
 * Usage:
 *   pnpm generate:overrides -- --emblems
 *   pnpm generate:overrides -- --shaders
 *
 * Options:
 *   --emblems     Generate emblem overrides.
 *   --shaders     Generate shader overrides.
 *   --<language>  Select the SQLite database language (default: es).
 *   --write       Save changes to the JSON file.
 *
 * Examples:
 *   pnpm generate:overrides -- --emblems --write
 *   pnpm generate:overrides -- --shaders --write
 *   pnpm generate:overrides -- --emblems --en
 *   pnpm generate:overrides -- --shaders --pt-br --write
 *
 * Requires the selected SQLite database to exist in the .cache/ directory.
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";

const args = process.argv.slice(2).filter((arg) => arg !== "--");

const selectedTypes = args.filter((arg) =>
    ["--emblems", "--shaders"].includes(arg),
);

const languageArgs = args.filter((arg) =>
    /^--[a-z]{2}(-[a-z]{2})?$/i.test(arg),
);

const LANG = languageArgs[0]?.replace(/^--/, "") ?? "es";
const DATABASE = `.cache/world-${LANG}.sqlite`;

const WRITE = args.includes("--write");

const unknownArgs = args.filter(
    (arg) =>
        !["--emblems", "--shaders", "--write"].includes(arg) &&
        !languageArgs.includes(arg),
);

const OUT_DIR = "src/data";

const CONFIG = {
    emblems: {
        bucket: 4274335291,
        file: `${OUT_DIR}/emblem-overrides-${LANG}.json`,
        filter: (item) => item.icon && item.secondaryIcon,
    },
    shaders: {
        bucket: 2973005342,
        file: `${OUT_DIR}/shader-overrides-${LANG}.json`,
        filter: (item) => item.hasIcon && item.tierTypeName,
    },
};

const EMPTY_FIELDS = {
    obtainable: null,
    note: "",
    section: "",
    order: null,
};

if (
    selectedTypes.length !== 1 ||
    languageArgs.length > 1 ||
    unknownArgs.length > 0
) {
    console.error(
        "Usage: pnpm generate:overrides -- --emblems|--shaders [--<language>] [--write]",
    );
    process.exit(1);
}

const TYPE = selectedTypes[0].replace("--", "");
const { bucket, file, filter } = CONFIG[TYPE];

const db = new DatabaseSync(DATABASE, { readOnly: true });

const items = db
    .prepare("SELECT json FROM DestinyInventoryItemDefinition")
    .all()
    .map((row) => JSON.parse(String(row.json)));

db.close();

let overrides = {};

try {
    overrides = JSON.parse(await readFile(file, "utf8"));
} catch (error) {
    if (error.code !== "ENOENT") throw error;
    console.log("Override file not found. Creating a new one.");
}

let added = 0;
let updated = 0;
let total = 0;

for (const item of items) {
    if (item.bucketTypeHash !== bucket || !filter(item)) continue;

    total++;

    const itemHash = String(item.itemHash);
    const existing = overrides[itemHash];

    if (!existing) {
        overrides[itemHash] = {
            name: item.itemName,
            ...structuredClone(EMPTY_FIELDS),
        };

        added++;
        continue;
    }

    let changed = false;

    if (!("name" in existing)) {
        existing.name = item.itemName;
        changed = true;
    }

    for (const [field, value] of Object.entries(EMPTY_FIELDS)) {
        if (!(field in existing)) {
            existing[field] = structuredClone(value);
            changed = true;
        }
    }

    if (changed) updated++;
}

console.log(`Type: ${TYPE}`);
console.log(`Language: ${LANG}`);
console.log(`Total matching items: ${total}`);
console.log(`New items: ${added}`);
console.log(`Updated items: ${updated}`);
console.log(`Mode: ${WRITE ? "write" : "dry-run"}`);

if (WRITE) {
    await mkdir(OUT_DIR, { recursive: true });
    await writeFile(file, JSON.stringify(overrides, null, 2));

    console.log("Saved to:", file);
} else {
    console.log("No changes were saved. Use --write to save.");
}
