import type { Emblem } from "../types/emblem.ts";
import { SECTION_ORDER } from "./sections.ts";

// Copia editable: añade aquí los nombres de sección que decidas para emblemas.
export const EMBLEM_SECTION_ORDER = [...SECTION_ORDER];

const RARITY_ORDER = [
    "Excepcional",
    "Leyenda",
    "Peculiar",
    "Poco común",
    "Común",
];

const rarityRank = (tier: string) => {
    const index = RARITY_ORDER.indexOf(tier);
    return index === -1 ? RARITY_ORDER.length : index;
};

export function compareEmblems(a: Emblem, b: Emblem) {
    const byOrder =
        a.order !== null && b.order !== null
            ? a.order - b.order
            : a.order !== null
              ? -1
              : b.order !== null
                ? 1
                : 0;

    return (
        byOrder ||
        rarityRank(a.tier) - rarityRank(b.tier) ||
        a.name.localeCompare(b.name, "es") ||
        a.hash - b.hash
    );
}
