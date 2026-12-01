import type { ShaderSection } from "../../utils/groupShaders.ts";
import { MAX_PER_SECTION } from "../../utils/groupShaders.ts";
import ItemPlaceholder from "../collectible/ItemPlaceholder.tsx";
import ItemSections from "../layout/ItemSections.tsx";
import ShaderCard from "./ShaderCard";

export const SECTIONS_PER_PAGE = 5;

interface Props {
    sections: ShaderSection[];
    page: number;
    direction: 1 | -1;
}

export default function ShaderSections({ sections, page, direction }: Props) {
    return (
        <ItemSections
            sections={sections.map(({ title, shaders }) => ({
                title,
                items: shaders,
            }))}
            page={page}
            direction={direction}
            maxPerSection={MAX_PER_SECTION}
            renderItem={(shader) => <ShaderCard shader={shader} />}
            renderPlaceholder={() => <ItemPlaceholder />}
        />
    );
}
