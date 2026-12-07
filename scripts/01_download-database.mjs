/**
 * Destiny Database Downloader
 *
 * Downloads and extracts the Destiny SQLite database from Bungie's API
 * manifest for the selected language.
 *
 * All downloaded ZIP files and extracted SQLite databases are stored in the
 * .cache/ directory. Existing ZIP downloads are reused to avoid unnecessary
 * downloads.
 *
 * Usage:
 *   pnpm download:database
 *   pnpm download:database -- --<language>
 *
 * Examples:
 *   pnpm download:database -- --es
 *   pnpm download:database -- --en
 *   pnpm download:database -- --pt-br
 *
 * Requires BUNGIE_API_KEY to be defined in the environment.
 */

import AdmZip from "adm-zip";
import { access, mkdir, writeFile } from "node:fs/promises";

const API_KEY = process.env.BUNGIE_API_KEY;
const LANG =
    process.argv
        .slice(2)
        .filter((arg) => arg !== "--")
        .find((arg) => arg.startsWith("--"))
        ?.replace(/^--/, "") ?? "es";
const CACHE_DIR = ".cache";

if (!API_KEY) {
    console.error("BUNGIE_API_KEY was not found in environment variables.");
    process.exit(1);
}

const manifestRes = await fetch(
    "https://www.bungie.net/d1/Platform/Destiny/Manifest/",
    {
        headers: { "X-API-Key": API_KEY },
    },
);

const manifest = (await manifestRes.json()).Response;

const path = manifest.mobileWorldContentPaths[LANG];

if (!path) {
    console.error(`Language "${LANG}" is not available.`);
    process.exit(1);
}

const fileName = path.split("/").pop();
const zipPath = `${CACHE_DIR}/${fileName}`;
const dbPath = `${CACHE_DIR}/world-${LANG}.sqlite`;

await mkdir(CACHE_DIR, { recursive: true });

const exists = await access(zipPath)
    .then(() => true)
    .catch(() => false);

if (exists) {
    console.log("Already downloaded:", fileName);
} else {
    console.log("Downloading", fileName, "...");

    const fileRes = await fetch(`https://www.bungie.net${path}`);

    if (!fileRes.ok) {
        console.error("Download failed:", fileRes.status);
        process.exit(1);
    }

    await writeFile(zipPath, Buffer.from(await fileRes.arrayBuffer()));
}

const zip = new AdmZip(zipPath);
const entries = zip.getEntries();

console.log(
    "Files inside ZIP:",
    entries.map((entry) => entry.entryName),
);

await writeFile(dbPath, entries[0].getData());

console.log("SQLite database saved to:", dbPath);
