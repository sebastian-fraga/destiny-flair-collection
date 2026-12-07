/**
 * Emblem Color Utility
 *
 * Companion module for 03_build-emblems.mjs.
 *
 * Provides image processing utilities to calculate emblem colors by
 * sampling the borders of their icons and banners.
 *
 * Features:
 * - Downloads and caches emblem images from Bungie.
 * - Samples RGB values from image borders.
 * - Calculates representative colors using median values.
 * - Detects color differences between icon and banner borders.
 * - Supports concurrent image processing.
 *
 * Exports:
 * - MISMATCH_THRESHOLD
 * - sampleEmblemColor()
 * - calculateEmblemColors()
 */

import jpeg from "jpeg-js";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const BUNGIE = "https://www.bungie.net";
const CACHE_DIR = ".cache/emblem-images";

const BORDER = 2;
const DOWNLOAD_TIMEOUT_MS = 15_000;

export const MISMATCH_THRESHOLD = 40;

// Load an image from the local cache or download it from Bungie.
async function loadImage(path) {
    const file = `${CACHE_DIR}/${path.split("/").pop()}`;
    let buffer;

    try {
        buffer = await readFile(file);
    } catch {
        const response = await fetch(`${BUNGIE}${path}`, {
            signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS),
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status} for ${path}`);
        }

        buffer = Buffer.from(await response.arrayBuffer());
        await writeFile(file, buffer);
    }

    return jpeg.decode(buffer, { useTArray: true });
}

// Create independent RGB channel arrays.
const createChannels = () => ({ r: [], g: [], b: [] });

// Collect pixel values from the specified image borders.
function collectEdge(image, sides, channels) {
    const { width, height, data } = image;

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const onEdge =
                y < BORDER ||
                y >= height - BORDER ||
                (sides.left && x < BORDER) ||
                (sides.right && x >= width - BORDER);

            if (!onEdge) continue;

            const i = (y * width + x) * 4;
            channels.r.push(data[i]);
            channels.g.push(data[i + 1]);
            channels.b.push(data[i + 2]);
        }
    }
}

// Calculate the median value of a channel.
function median(values) {
    const sorted = Uint8Array.from(values).sort();
    return sorted[Math.floor(sorted.length / 2)];
}

// Calculate the median RGB color.
const medianColor = ({ r, g, b }) => [median(r), median(g), median(b)];

// Convert an RGB array to a hexadecimal color.
const toHex = (rgb) =>
    `#${rgb.map((value) => value.toString(16).padStart(2, "0")).join("")}`;

// Sample the emblem icon and banner borders to calculate their shared color.
export function sampleEmblemColor(icon, header) {
    if (icon.height !== header.height) {
        throw new Error(
            `Different heights (icon: ${icon.height}, banner: ${header.height})`,
        );
    }

    const iconEdge = createChannels();
    collectEdge(icon, { left: true }, iconEdge);

    const headerEdge = createChannels();
    collectEdge(header, { right: true }, headerEdge);

    const all = {
        r: iconEdge.r.concat(headerEdge.r),
        g: iconEdge.g.concat(headerEdge.g),
        b: iconEdge.b.concat(headerEdge.b),
    };

    const iconColor = medianColor(iconEdge);
    const headerColor = medianColor(headerEdge);

    return {
        color: toHex(medianColor(all)),
        mismatch: Math.hypot(
            iconColor[0] - headerColor[0],
            iconColor[1] - headerColor[1],
            iconColor[2] - headerColor[2],
        ),
    };
}

// Process multiple items while limiting concurrent operations.
async function mapLimit(items, limit, fn) {
    const results = new Array(items.length);
    let next = 0;

    async function worker() {
        while (next < items.length) {
            const index = next++;
            results[index] = await fn(items[index]);
        }
    }

    await Promise.all(
        Array.from({ length: Math.min(limit, items.length) }, worker),
    );

    return results;
}

// Calculate colors for multiple emblems with configurable concurrency.
export async function calculateEmblemColors(emblems, { concurrency = 8 } = {}) {
    await mkdir(CACHE_DIR, { recursive: true });

    const results = await mapLimit(emblems, concurrency, async (emblem) => {
        try {
            const [icon, header] = await Promise.all([
                loadImage(emblem.icon),
                loadImage(emblem.header),
            ]);

            return sampleEmblemColor(icon, header);
        } catch (error) {
            console.log(
                `  (no color) ${emblem.hash} | ${emblem.name}: ${error.message}`,
            );

            return null;
        }
    });

    return new Map(
        emblems.map((emblem, index) => [emblem.hash, results[index]]),
    );
}
