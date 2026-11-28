import ItemCard from "./collectible/ItemCard.tsx";
import ItemTooltipContent from "./collectible/ItemTooltipContent.tsx";
import type { Emblem } from "../types/emblem.ts";
import type { TooltipContext } from "../types/collectible.ts";

interface Props {
    emblem: Emblem;
}

function renderEmblemTooltip(item: Emblem, context: TooltipContext) {
    return <ItemTooltipContent item={item} typeLabel="Emblema" banner={context.hasBeenShown ? item.header : undefined} />;
}

export default function EmblemCard({ emblem }: Props) {
    return (
        <ItemCard item={emblem} renderTooltip={renderEmblemTooltip} />
    );
}
