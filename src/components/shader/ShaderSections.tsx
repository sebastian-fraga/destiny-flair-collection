import type { ShaderSection } from "../../utils/groupShaders.ts";
import { MAX_PER_SECTION } from "../../utils/groupShaders.ts";
import ItemCard from "../collectible/ItemCard.tsx";
import ItemPlaceholder from "../collectible/ItemPlaceholder.tsx";
import ItemTooltipContent from "../collectible/ItemTooltipContent.tsx";
import ItemSections from "../layout/ItemSections.tsx";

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
            renderItem={(shader) => (
                <ItemCard
                    item={shader}
                    renderTooltip={(item) => (
                        <ItemTooltipContent item={item} typeLabel="Shader" />
                    )}
                />
            )}
            renderPlaceholder={() => <ItemPlaceholder />}
        />
    );
}
