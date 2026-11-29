import type { Sectioned } from "../types/collectible.ts";
import { toRoman } from "./roman.ts";

export interface Section<T extends Sectioned> {
    title: string;
    items: T[];
}

export interface GroupOptions<T extends Sectioned> {
    order: readonly string[];
    noSection: string;
    maxPerSection: number;
    compare: (a: T, b: T) => number;
}

function splitSection<T extends Sectioned>(
    name: string,
    list: T[],
    maxPerSection: number,
): Section<T>[] {
    const parts: Section<T>[] = [];

    for (let i = 0; i < list.length; i += maxPerSection) {
        const partNumber = i / maxPerSection + 1;
        parts.push({
            title: partNumber === 1 ? name : `${name} ${toRoman(partNumber)}`,
            items: list.slice(i, i + maxPerSection),
        });
    }

    return parts;
}

export function groupSections<T extends Sectioned>(
    items: T[],
    options: GroupOptions<T>,
): Section<T>[] {
    const groups = new Map<string, T[]>();
    for (const item of items) {
        const key = item.section || options.noSection;
        groups.set(key, [...(groups.get(key) ?? []), item]);
    }

    const known = options.order.filter((name) => groups.has(name));
    const extra = [...groups.keys()]
        .filter(
            (name) => !options.order.includes(name) && name !== options.noSection,
        )
        .sort((a, b) => a.localeCompare(b, "es"));
    const orderedNames = [
        ...known,
        ...extra,
        ...(groups.has(options.noSection) ? [options.noSection] : []),
    ];

    return orderedNames.flatMap((name) => {
        const sorted = [...(groups.get(name) ?? [])].sort(options.compare);
        return splitSection(name, sorted, options.maxPerSection);
    });
}
