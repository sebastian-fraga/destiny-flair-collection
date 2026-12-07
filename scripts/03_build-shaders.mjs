/**
 * Destiny Shaders Builder
 *
 * Builds the shaders.json file using the selected language's
 * SQLite database and its corresponding override file.
 *
 * Features:
 * - Filters valid shaders and applies custom metadata overrides.
 * - Excludes shaders marked as hidden.
 * - Optionally retrieves source information from the Destiny manifest.
 * - Sorts shaders alphabetically by name.
 * - Reports metadata statistics and source information.
 *
 * Usage:
 *   pnpm build:shaders
 *   pnpm build:shaders -- --en
 *   pnpm build:shaders -- --pt-br
 *
 * Options:
 *   --<language>  Select the SQLite database and override language (default: es).
 *
 * Requires the selected SQLite database to exist in the .cache/ directory.
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";

// Parse command-line arguments, ignoring pnpm's argument separator.
const args = process.argv.slice(2).filter((arg) => arg !== "--");

const languageArgs = args.filter((arg) =>
    /^--[a-z]{2}(-[a-z]{2})?$/i.test(arg),
);

const LANG = languageArgs[0]?.replace(/^--/, "") ?? "es";

if (
    languageArgs.length > 1 ||
    args.some((arg) => !languageArgs.includes(arg))
) {
    console.error("Usage: pnpm build:shaders [--<language>]");
    process.exit(1);
}

const SHADER_BUCKET = 2973005342;
const OUT_DIR = "src/data";
const OVERRIDES_FILE = `${OUT_DIR}/shader-overrides-${LANG}.json`;
const DATABASE = `.cache/world-${LANG}.sqlite`;

const USE_MANIFEST_SOURCES = false;

// Open the selected language database and load its shader overrides.
const db = new DatabaseSync(DATABASE, { readOnly: true });
const parse = (row) => JSON.parse(String(row.json));

let overrides = {};

try {
    overrides = JSON.parse(await readFile(OVERRIDES_FILE, "utf8"));
} catch (error) {
    if (error.code === "ENOENT") {
        console.log(`Override file not found: ${OVERRIDES_FILE}`);
    } else {
        throw error;
    }
}

// Load reward source definitions and inventory item definitions.
const sourceByHash = new Map(
    db
        .prepare("SELECT json FROM DestinyRewardSourceDefinition")
        .all()
        .map(parse)
        .map((source) => [source.sourceHash, source]),
);

const items = db
    .prepare("SELECT json FROM DestinyInventoryItemDefinition")
    .all()
    .map(parse);

db.close();

// Filter valid shaders and apply their custom metadata.
const shaders = [];
let excludedClassified = 0;
let hidden = 0;

for (const item of items) {
    if (item.bucketTypeHash !== SHADER_BUCKET) continue;

    if (!item.hasIcon || !item.tierTypeName) {
        excludedClassified++;
        continue;
    }

    const override = overrides[item.itemHash];

    if (override?.hidden === true) {
        hidden++;
        continue;
    }

    const manifestSources = USE_MANIFEST_SOURCES
        ? (item.sourceHashes ?? [])
              .map((hash) => sourceByHash.get(hash)?.sourceName)
              .filter(Boolean)
        : [];

    let sources;
    let sourceOrigin;

    if (override?.sources?.length > 0) {
        sources = override.sources;
        sourceOrigin = "manual";
    } else if (manifestSources.length > 0) {
        sources = manifestSources;
        sourceOrigin = "manifest";
    } else {
        sources = [];
        sourceOrigin = "pendiente";
    }

    const obtainable =
        override?.obtainable === true || override?.obtainable === false
            ? override.obtainable
            : null;

    const section =
        typeof override?.section === "string" ? override.section.trim() : "";

    const order =
        typeof override?.order === "number" && Number.isFinite(override.order)
            ? override.order
            : null;

    shaders.push({
        hash: item.itemHash,
        name: item.itemName,
        description: item.itemDescription,
        icon: item.icon,
        tier: item.tierTypeName,
        sources,
        sourceOrigin,
        obtainable,
        note: override?.note ?? "",
        section,
        order,
    });
}

// Sort shaders alphabetically by name.
shaders.sort((a, b) => a.name.localeCompare(b.name, "es"));

// Collect source origin statistics.
const sourceOriginCounts = {};

for (const shader of shaders) {
    sourceOriginCounts[shader.sourceOrigin] =
        (sourceOriginCounts[shader.sourceOrigin] ?? 0) + 1;
}

// Collect availability statistics.
const availabilityCounts = { true: 0, false: 0, unreviewed: 0 };

for (const shader of shaders) {
    if (shader.obtainable === true) availabilityCounts.true++;
    else if (shader.obtainable === false) availabilityCounts.false++;
    else availabilityCounts.unreviewed++;
}

// Collect section statistics.
const sectionCounts = {};

for (const shader of shaders) {
    const section = shader.section || "(unassigned)";
    sectionCounts[section] = (sectionCounts[section] ?? 0) + 1;
}

// Display generation statistics.
console.log("Language:", LANG);
console.log("Shaders generated:", shaders.length);
console.log("Excluded classified items:", excludedClassified);
console.log("Hidden shaders:", hidden);
console.log("By source origin:", sourceOriginCounts);
console.log(
    "Availability (obtainable / unobtainable / unreviewed):",
    availabilityCounts,
);
console.log("By section:", sectionCounts);
console.log(
    "With order assigned:",
    shaders.filter((shader) => shader.order !== null).length,
);

// Write the generated shader data to the output file.
await mkdir(OUT_DIR, { recursive: true });
await writeFile(
    `${OUT_DIR}/shaders-${LANG}.json`,
    JSON.stringify(shaders, null, 2),
);

console.log(`Saved to ${OUT_DIR}/shaders-${LANG}.json`);
