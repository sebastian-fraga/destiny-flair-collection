import type { ReactNode } from "react";
import type { CollectibleItem } from "../../types/collectible.ts";
import { defaultTier, tierStyles } from "../../utils/tierStyles.ts";

interface Props {
    item: CollectibleItem;
    typeLabel: string;
    media?: ReactNode;
}

export default function ItemTooltipContent({ item, typeLabel, media }: Props) {
    const tier = tierStyles[item.tier] ?? defaultTier;

    return (
        <>
            <div
                className={`flex flex-col px-3.5 pt-3 pb-0 gap-px ${tier.header} ${tier.text}`}
            >
                <strong className="text-[22px]/5 font-medium uppercase tracking-wide">
                    {item.name}
                </strong>

                <div
                    className={`flex justify-between tracking-wide text-[16px] pb-1`}
                >
                    <span className="opacity-80 tracking-wide">
                        {typeLabel}
                    </span>
                    {item.tier !== "Común" && (
                        <span className="opacity-30">{item.tier}</span>
                    )}
                </div>
            </div>

            {item.obtainable === false && (
                <div className="bg-red-400/70 px-3">Ya no se puede obtener</div>
            )}

            {media}

            {item.note && (
                <p className="text-[13px]/5 italic text-zinc-300/90 pt-1 pb-2 px-3">
                    {item.note}
                </p>
            )}
        </>
    );
}
