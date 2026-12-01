import type { Shader } from "../types/shader.ts";
import { MAX_PER_SECTION } from "../constants/sections.ts";
import { SECTION_ORDER, NO_SECTION } from "./sections.ts";
import { compareShaders } from "./sortShaders.ts";
import { groupSections } from "./groupSections.ts";

export interface ShaderSection {
    title: string;
    shaders: Shader[];
}

export function buildSections(shaders: Shader[]): ShaderSection[] {
    return groupSections(shaders, {
        order: SECTION_ORDER,
        noSection: NO_SECTION,
        maxPerSection: MAX_PER_SECTION,
        compare: compareShaders,
    }).map(({ title, items }) => ({ title, shaders: items }));
}
