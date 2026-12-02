import type { Sectioned } from "./collectible.ts";

export interface Emblem extends Sectioned {
    header: string;
    color?: string;
}
