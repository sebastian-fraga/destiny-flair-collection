import jpeg from "jpeg-js";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const BUNGIE = "https://www.bungie.net";
const CACHE_DIR = ".cache/emblem-images";

const BORDER = 2;

const DOWNLOAD_TIMEOUT_MS = 15_000;

export const MISMATCH_THRESHOLD = 40;

async function loadImage(path) {
    const file = `${CACHE_DIR}/${path.split("/").pop()}`;
    let buffer;

    try {
        buffer = await readFile(file);
    } catch {
        const res = await fetch(`${BUNGIE}${path}`, {
            signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status} en ${path}`);

        buffer = Buffer.from(await res.arrayBuffer());
        await writeFile(file, buffer);
    }

    return jpeg.decode(buffer, { useTArray: true });
}

const newChannels = () => ({ r: [], g: [], b: [] });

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

function median(values) {
    const sorted = Uint8Array.from(values).sort();
    return sorted[Math.floor(sorted.length / 2)];
}

const medianColor = ({ r, g, b }) => [median(r), median(g), median(b)];

const toHex = (rgb) =>
    `#${rgb.map((value) => value.toString(16).padStart(2, "0")).join("")}`;

export function sampleEmblemColor(icon, header) {
    if (icon.height !== header.height) {
        throw new Error(
            `alturas distintas (ícono ${icon.height}, banner ${header.height})`,
        );
    }

    const iconEdge = newChannels();
    collectEdge(icon, { left: true }, iconEdge);

    const headerEdge = newChannels();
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
                `  (sin color) ${emblem.hash} | ${emblem.name}: ${error.message}`,
            );
            return null;
        }
    });

    return new Map(emblems.map((emblem, i) => [emblem.hash, results[i]]));
}
