/**
 * Duplicated Order Checker
 *
 * Checks for duplicated order values within each section of the selected
 * emblem or shader JSON file.
 *
 * Usage:
 *   pnpm check:order -- --emblems
 *   pnpm check:order -- --shaders
 *   pnpm check:order -- --emblems --en
 *   pnpm check:order -- --shaders --pt-br
 *
 * Options:
 *   --emblems    Check emblem order values.
 *   --shaders    Check shader order values.
 *   --<language>  Select the data language (default: es).
 */

import { readFile } from "node:fs/promises";

// Parse command-line arguments, ignoring pnpm's argument separator.
const args = process.argv.slice(2).filter((arg) => arg !== "--");

const selectedTypes = args.filter((arg) =>
    ["--emblems", "--shaders"].includes(arg),
);

const languageArgs = args.filter((arg) =>
    /^--[a-z]{2}(-[a-z]{2})?$/i.test(arg),
);

const LANG = languageArgs[0]?.replace(/^--/, "") ?? "es";
const TYPE = selectedTypes[0]?.replace(/^--/, "");

const unknownArgs = args.filter(
    (arg) =>
        !["--emblems", "--shaders"].includes(arg) &&
        !languageArgs.includes(arg),
);

if (
    selectedTypes.length !== 1 ||
    languageArgs.length > 1 ||
    unknownArgs.length > 0
) {
    console.error(
        "Usage: pnpm check:order -- --emblems|--shaders [--<language>]",
    );
    process.exit(1);
}

const FILE = `src/data/${TYPE}-${LANG}.json`;

let data;

try {
    data = JSON.parse(await readFile(FILE, "utf8"));
} catch (error) {
    if (error.code === "ENOENT") {
        console.error(`Data file not found: ${FILE}`);
        process.exit(1);
    }

    throw error;
}

// Group items by section.
const sections = Object.groupBy(
    data.filter(
        (item) =>
            item.section &&
            typeof item.order === "number" &&
            Number.isFinite(item.order),
    ),
    (item) => item.section,
);

let totalDuplicates = 0;

// Check for duplicated order values within each section.
for (const [section, items] of Object.entries(sections)) {
    const grouped = Object.groupBy(items, (item) => item.order);

    const duplicates = Object.entries(grouped)
        .filter(([, group]) => group.length > 1)
        .sort(([a], [b]) => Number(a) - Number(b));

    if (duplicates.length === 0) continue;

    console.log(`\n${section}:`);

    for (const [order, group] of duplicates) {
        console.log(`\n  Order ${order} (${group.length} items):`);

        for (const item of group) {
            console.log(`    - ${item.name} (${item.hash})`);
        }

        totalDuplicates++;
    }
}

console.log("\nLanguage:", LANG);
console.log("Type:", TYPE);
console.log("Duplicate orders found:", totalDuplicates);
