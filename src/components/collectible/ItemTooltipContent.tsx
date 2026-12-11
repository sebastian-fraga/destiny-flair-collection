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
                className={`flex flex-col px-3.5 pt-3 pb-0 gap-px isolate ${tier.header} ${tier.text} `}
            >
                <strong className="text-[22px]/5 font-medium uppercase tracking-wide">
                    {item.name}
                </strong>

                <div
                    className={`flex justify-between tracking-wide text-[17px] pb-1.5`}
                >
                    <span className="opacity-70 tracking-wide">
                        {typeLabel}
                    </span>
                    {item.tier !== "Común" && (
                        <span className="opacity-20 tracking-wide">
                            {item.tier}
                        </span>
                    )}
                </div>
            </div>

            {item.obtainable === false && (
                <div className="bg-red-400/60 px-3 text-[17px] tracking-wide backdrop-blur-xs">
                    Ya no se puede obtener
                </div>
            )}

            {media}

            {item.note && (
                <p
                    className={`text-[14px]/5 text-pretty lg:max-w-90 italic text-zinc-300/90 lg:pb-2 pb-3 ${!media ? "pt-2 px-4" : "lg:px-5 lg:-mt-1 px-3.5"}`}
                >
                    {item.note}
                </p>
            )}
        </>
    );
}
