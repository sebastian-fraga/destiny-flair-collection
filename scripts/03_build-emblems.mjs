/**
 * Destiny Emblems Builder
 *
 * Builds the emblems.json file using the selected language's SQLite database
 * and its corresponding override file.
 *
 * Features:
 * - Filters valid emblems and applies custom metadata overrides.
 * - Excludes emblems marked as hidden.
 * - Sorts emblems by rarity and name.
 * - Calculates emblem colors by sampling their icon and banner borders.
 * - Supports manually assigned colors through overrides.
 * - Reports missing assets, metadata statistics, and color mismatches.
 *
 * Usage:
 *   pnpm build:emblems
 *   pnpm build:emblems -- --en
 *   pnpm build:emblems -- --pt-br
 *
 * Options:
 *   --<language>  Select the SQLite database and override language (default: es).
 *
 * Requires the selected SQLite database to exist in the .cache/ directory.
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import { calculateEmblemColors, MISMATCH_THRESHOLD } from "./emblem-color.mjs";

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
    console.error("Usage: pnpm build:emblems [--<language>]");
    process.exit(1);
}

const EMBLEM_BUCKET = 4274335291;
const OUT_DIR = "src/data";
const OVERRIDES_FILE = `${OUT_DIR}/emblem-overrides-${LANG}.json`;
const DATABASE = `.cache/world-${LANG}.sqlite`;
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

const RARITY_ORDER = [
    "Excepcional",
    "Leyenda",
    "Peculiar",
    "Poco común",
    "Común",
];

// Open the selected language database and load its emblem overrides.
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

// Load all inventory item definitions from the database.
const items = db
    .prepare("SELECT json FROM DestinyInventoryItemDefinition")
    .all()
    .map(parse);

db.close();

// Filter valid emblems and apply their custom metadata.
const emblems = [];
let hidden = 0;
let missingIcon = 0;
let missingBanner = 0;
let withOverrides = 0;

for (const item of items) {
    if (item.bucketTypeHash !== EMBLEM_BUCKET) continue;

    const override = overrides[item.itemHash];

    if (override?.hidden === true) {
        hidden++;
        continue;
    }

    if (!item.icon) {
        missingIcon++;
        console.log(`  (missing icon) ${item.itemHash} | ${item.itemName}`);
        continue;
    }

    if (!item.secondaryIcon) {
        missingBanner++;
        console.log(`  (missing banner) ${item.itemHash} | ${item.itemName}`);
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
        withOverrides++;

        if (override.sources !== undefined) emblem.sources = override.sources;
        if (override.obtainable !== undefined)
            emblem.obtainable = override.obtainable;
        if (override.note !== undefined) emblem.note = override.note;
    }

    emblems.push(emblem);
}

// Sort emblems by rarity, then alphabetically by name.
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

// --- Emblem color calculation (outer tooltip frame) ---
// A valid manual color override ("#rrggbb") takes priority and skips image
// sampling for that emblem. All remaining colors are sampled from the
// borders of the emblem icon and banner.
const getManualColor = (emblem) => {
    const value = overrides[emblem.hash]?.color;
    if (value === undefined) return null;

    if (typeof value === "string" && HEX_COLOR.test(value)) {
        return value.toLowerCase();
    }

    console.warn(
        `  (invalid override color, ignored) ${emblem.hash} | ${emblem.name}: ${JSON.stringify(value)}`,
    );
    return null;
};

// Only sample emblems without a valid manual color override.
const toSample = emblems.filter((emblem) => getManualColor(emblem) === null);
const sampled = await calculateEmblemColors(toSample);

let manualColors = 0;
let sampledColors = 0;
let missingColors = 0;
const mismatches = [];

// Apply manual or sampled colors to each emblem.
for (const emblem of emblems) {
    const manual = getManualColor(emblem);

    if (manual !== null) {
        emblem.color = manual;
        manualColors++;
        continue;
    }

    const result = sampled.get(emblem.hash);

    if (!result) {
        missingColors++;
        continue;
    }

    emblem.color = result.color;
    sampledColors++;

    if (result.mismatch > MISMATCH_THRESHOLD) {
        mismatches.push({
            hash: emblem.hash,
            name: emblem.name,
            color: result.color,
            mismatch: result.mismatch,
        });
    }
}

// Sort color mismatches by severity.
mismatches.sort((a, b) => b.mismatch - a.mismatch);

// Collect metadata statistics.
const rarityCounts = {};
for (const emblem of emblems) {
    rarityCounts[emblem.tier] = (rarityCounts[emblem.tier] ?? 0) + 1;
}

const withSources = emblems.filter((e) => e.sources !== undefined).length;
const withObtainable = emblems.filter((e) => e.obtainable !== undefined).length;
const withNote = emblems.filter((e) => e.note !== undefined).length;
const withSection = emblems.filter((e) => e.section !== "").length;
const withOrder = emblems.filter((e) => e.order !== null).length;

// Convert section page numbers to Roman numerals.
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

// Generate section page titles, splitting every 12 emblems into a new page.
const sectionCounts = {};

for (const emblem of emblems) {
    const key = emblem.section || "Otros";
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

// Detect duplicate section page titles.
const duplicatedTitles = [
    ...new Set(titles.filter((title, i) => titles.indexOf(title) !== i)),
];

// Display generation statistics.
console.log("Language:", LANG);
console.log("Emblems generated:", emblems.length);
console.log("Hidden emblems:", hidden);
console.log("Missing icons:", missingIcon);
console.log("Missing banners:", missingBanner);
console.log("Emblems with overrides:", withOverrides);
console.log("By rarity:", rarityCounts);
console.log(
    "Optional metadata -> sources:",
    withSources,
    "| obtainable:",
    withObtainable,
    "| note:",
    withNote,
);
console.log("With section:", withSection, "| with order:", withOrder);
console.log(
    "Colors -> sampled:",
    sampledColors,
    "| manual overrides:",
    manualColors,
    "| missing:",
    missingColors,
);

// Report emblems whose icon and banner border colors differ significantly.
if (mismatches.length > 0) {
    console.warn(
        `Icon/banner border mismatches (distance > ${MISMATCH_THRESHOLD}): ${mismatches.length}`,
    );

    for (const mismatch of mismatches.slice(0, 15)) {
        console.warn(
            `  ${mismatch.hash} | ${mismatch.name} | ${mismatch.color} | distance ${mismatch.mismatch.toFixed(0)}`,
        );
    }

    if (mismatches.length > 15) {
        console.warn(`  ... and ${mismatches.length - 15} more`);
    }
} else {
    console.log("Icon/banner borders: no significant differences");
}

// Report duplicate section page titles.
if (duplicatedTitles.length > 0) {
    console.warn("Duplicate section page titles:", duplicatedTitles);
} else {
    console.log("Section page titles: no duplicates");
}

// Write the generated emblem data to the output file.
await mkdir(OUT_DIR, { recursive: true });
await writeFile(
    `${OUT_DIR}/emblems-${LANG}.json`,
    JSON.stringify(emblems, null, 2),
);

console.log(`Saved to ${OUT_DIR}/emblems-${LANG}.json`);
