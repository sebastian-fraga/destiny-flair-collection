import EmblemMedia from "./EmblemMedia.tsx";
import ItemCard from "./collectible/ItemCard.tsx";
import ItemTooltipContent from "./collectible/ItemTooltipContent.tsx";
import type { TooltipContext } from "../types/collectible.ts";
import type { Emblem } from "../types/emblem.ts";

interface Props {
    emblem: Emblem;
}

function renderEmblemTooltip(item: Emblem, context: TooltipContext) {
    return (
        <ItemTooltipContent
            item={item}
            typeLabel="Emblema"
            media={context.hasBeenShown ? <EmblemMedia emblem={item} /> : null}
        />
    );
}

export default function EmblemCard({ emblem }: Props) {
    return (
        <ItemCard item={emblem} renderTooltip={renderEmblemTooltip} />
    );
}
