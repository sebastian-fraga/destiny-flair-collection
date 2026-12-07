/**
 * Destiny API Manifest Check
 *
 * Optional utility script to verify the availability and structure of the
 * Destiny API manifest.
 *
 * It checks the API response, displays the manifest version, lists the
 * available languages, and optionally displays a specific language's content
 * path.
 *
 * Usage:
 *   pnpm get:manifest
 *   pnpm get:manifest -- --<language>
 *
 * Examples:
 *   pnpm get:manifest -- --es
 *   pnpm get:manifest -- --en
 *   pnpm get:manifest -- --pt-br
 *
 * Requires BUNGIE_API_KEY to be defined in the environment.
 */

const API_KEY = process.env.BUNGIE_API_KEY;

if (!API_KEY) {
    console.error("BUNGIE_API_KEY was not found in environment variables.");
    process.exit(1);
}

const res = await fetch(
    "https://www.bungie.net/d1/Platform/Destiny/Manifest/",
    {
        headers: { "X-API-Key": API_KEY },
    },
);

if (!res.ok) {
    console.error("HTTP error:", res.status, res.statusText);
    process.exit(1);
}

const data = await res.json();
const contentPaths = data.Response?.mobileWorldContentPaths ?? {};

const requestedLanguage = process.argv
    .slice(2)
    .filter((arg) => arg !== "--")
    .find((arg) => arg.startsWith("--"))
    ?.replace(/^--/, "");

console.log("API status:", data.ErrorStatus);
console.log("Manifest version:", data.Response?.version);
console.log("Available languages:", Object.keys(contentPaths));

if (requestedLanguage) {
    const contentPath = contentPaths[requestedLanguage];

    if (!contentPath) {
        console.error(`Language "${requestedLanguage}" is not available.`);
        process.exit(1);
    }

    console.log(
        `${requestedLanguage.toUpperCase()} content path:`,
        contentPath,
    );
}
