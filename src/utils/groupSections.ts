import type { Sectioned } from "../types/collectible.ts";

export interface Section<T extends Sectioned> {
    id: number | null;
    name: string;
    part: number;
    items: T[];
}

export interface GroupOptions<T extends Sectioned> {
    order: readonly string[];
    noSection: string;
    maxPerSection: number;
    compare: (a: T, b: T) => number;
}

function getSectionId(
    name: string,
    order: readonly string[],
    noSection: string,
): number | null {
    if (name === noSection) return 0;

    const index = order.indexOf(name);
    return index === -1 ? null : index + 1;
}

function splitSection<T extends Sectioned>(
    name: string,
    id: number | null,
    list: T[],
    maxPerSection: number,
): Section<T>[] {
    const parts: Section<T>[] = [];

    for (let i = 0; i < list.length; i += maxPerSection) {
        parts.push({
            id,
            name,
            part: i / maxPerSection + 1,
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
            (name) =>
                !options.order.includes(name) && name !== options.noSection,
        )
        .sort((a, b) => a.localeCompare(b, "es"));
    const orderedNames = [
        ...known,
        ...extra,
        ...(groups.has(options.noSection) ? [options.noSection] : []),
    ];

    return orderedNames.flatMap((name) => {
        const sorted = [...(groups.get(name) ?? [])].sort(options.compare);
        const id = getSectionId(name, options.order, options.noSection);
        return splitSection(name, id, sorted, options.maxPerSection);
    });
}
