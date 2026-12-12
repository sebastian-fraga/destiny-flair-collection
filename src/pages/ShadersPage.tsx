import ItemCard from "../components/collectible/ItemCard.tsx";
import ItemPlaceholder from "../components/collectible/ItemPlaceholder.tsx";
import ItemTooltipContent from "../components/collectible/ItemTooltipContent.tsx";
import DestinyShaderIcon from "../components/icons/DestinyShaderIcon.tsx";
import CollectionPage from "../components/layout/CollectionPage.tsx";
import { MAX_PER_SECTION } from "../constants/sections.ts";
import shadersData from "../data/shaders.json";
import { useTranslation } from "../i18n/index.ts";
import type { Shader } from "../types/shader.ts";
import { groupSections } from "../utils/groupSections.ts";
import { NO_SECTION, SECTION_ORDER } from "../utils/sections.ts";
import { compareShaders } from "../utils/sortShaders.ts";

const shaders = shadersData as unknown as Shader[];

const sections = groupSections(shaders, {
    order: SECTION_ORDER,
    noSection: NO_SECTION,
    maxPerSection: MAX_PER_SECTION,
    compare: compareShaders,
});

interface Props {
    onNavigateHome: () => void;
}

export default function ShadersPage({ onNavigateHome }: Props) {
    const { t } = useTranslation();
    return (
        <CollectionPage
            items={sections}
            title={t.shaders.title}
            ariaLabel={t.shaders.title}
            onNavigateHome={onNavigateHome}
            backgroundIcon={
                <DestinyShaderIcon className="lg:size-350 size-200" />
            }
            renderItem={(shader, onLoad, canShowTooltip) => (
                <ItemCard
                    item={shader}
                    onLoad={onLoad}
                    canShowTooltip={canShowTooltip}
                    renderTooltip={(item) => (
                        <ItemTooltipContent
                            item={item}
                            typeLabel={t.common.items.shader}
                        />
                    )}
                />
            )}
            renderPlaceholder={() => <ItemPlaceholder />}
        />
    );
}
