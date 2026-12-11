import ItemCard from "../components/collectible/ItemCard.tsx";
import ItemPlaceholder from "../components/collectible/ItemPlaceholder.tsx";
import ItemTooltipContent from "../components/collectible/ItemTooltipContent.tsx";
import CollectionPage from "../components/layout/CollectionPage.tsx";
import EmblemMedia from "../components/emblem/EmblemMedia.tsx";
import DestinyEmblemIcon from "../components/icons/DestinyEmblemIcon.tsx";
import emblemsData from "../data/emblems.json";
import type { TooltipContext } from "../types/collectible.ts";
import type { Emblem } from "../types/emblem.ts";
import { MAX_PER_SECTION } from "../constants/sections.ts";
import { groupSections } from "../utils/groupSections.ts";
import { NO_SECTION } from "../utils/sections.ts";
import { compareEmblems, EMBLEM_SECTION_ORDER } from "../utils/sortEmblems.ts";

const emblems = emblemsData as unknown as Emblem[];

const sections = groupSections(emblems, {
    order: EMBLEM_SECTION_ORDER,
    noSection: NO_SECTION,
    maxPerSection: MAX_PER_SECTION,
    compare: compareEmblems,
});

interface Props {
    onNavigateHome: () => void;
}

export default function EmblemsPage({ onNavigateHome }: Props) {
    return (
        <CollectionPage
            items={sections}
            title="Colección de emblemas de Destiny"
            ariaLabel="Paginación de emblemas"
            onNavigateHome={onNavigateHome}
            backgroundIcon={<DestinyEmblemIcon className="lg:size-350 size-200" />}
            renderItem={(emblem, onLoad, canShowTooltip) => (
                <ItemCard
                    item={emblem}
                    onLoad={onLoad}
                    canShowTooltip={canShowTooltip}
                    renderTooltip={(item, context: TooltipContext) => (
                        <ItemTooltipContent
                            item={item}
                            typeLabel="Emblema"
                            media={
                                context.hasBeenShown ? (
                                    <EmblemMedia emblem={item} />
                                ) : null
                            }
                        />
                    )}
                />
            )}
            renderPlaceholder={() => <ItemPlaceholder />}
        />
    );
}
