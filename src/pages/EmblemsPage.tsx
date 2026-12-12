import ItemCard from "../components/collectible/ItemCard.tsx";
import ItemPlaceholder from "../components/collectible/ItemPlaceholder.tsx";
import ItemTooltipContent from "../components/collectible/ItemTooltipContent.tsx";
import EmblemMedia from "../components/emblem/EmblemMedia.tsx";
import DestinyEmblemIcon from "../components/icons/DestinyEmblemIcon.tsx";
import CollectionPage from "../components/layout/CollectionPage.tsx";
import { MAX_PER_SECTION } from "../constants/sections.ts";
import emblemsData from "../data/emblems.json";
import { useTranslation } from "../i18n/index.ts";
import type { TooltipContext } from "../types/collectible.ts";
import type { Emblem } from "../types/emblem.ts";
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
    const { t } = useTranslation();

    return (
        <CollectionPage
            items={sections}
            title={t.emblems.title}
            ariaLabel={t.emblems.title}
            onNavigateHome={onNavigateHome}
            backgroundIcon={
                <DestinyEmblemIcon className="lg:size-350 size-200" />
            }
            renderItem={(emblem, onLoad, canShowTooltip) => (
                <ItemCard
                    item={emblem}
                    onLoad={onLoad}
                    canShowTooltip={canShowTooltip}
                    renderTooltip={(item, context: TooltipContext) => (
                        <ItemTooltipContent
                            item={item}
                            typeLabel={t.common.items.emblem}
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
