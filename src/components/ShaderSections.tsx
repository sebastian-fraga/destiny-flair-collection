import type { ShaderSection } from "../utils/groupShaders.ts";
import { MAX_PER_SECTION } from "../utils/groupShaders.ts";
import ItemSections from "./ItemSections.tsx";
import ShaderCard from "./ShaderCard";

export const SECTIONS_PER_PAGE = 5;

interface Props {
    sections: ShaderSection[];
    page: number;
    direction: 1 | -1;
}

function ShaderPlaceholder() {
    return (
        <div className="relative aspect-square w-full bg-transparent">
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white/20" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white/20" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white/20" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/20" />
        </div>
    );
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
            renderPlaceholder={() => <ShaderPlaceholder />}
        />
    );
}
