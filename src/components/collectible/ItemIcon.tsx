import { useState } from "react";
import type { CollectibleItem } from "../../types/collectible.ts";

const BUNGIE = "https://www.bungie.net";

interface ItemIconProps<T extends CollectibleItem> {
    item: T;
    onLoad: () => void;
}

export default function ItemIcon<T extends CollectibleItem>({
    item,
    onLoad,
}: ItemIconProps<T>) {
    const [isLoaded, setIsLoaded] = useState(false);

    const isUnavailable = item.obtainable === false;

    return (
        <div className="relative">
            <img
                src={`${BUNGIE}${item.icon}`}
                alt={item.name}
                width={92}
                height={92}
                loading="lazy"
                decoding="async"
                draggable={false}
                className={`aspect-square w-full h-auto border-2 lg:border-3 transition-[opacity,scale] duration-100 hover:scale-105 relative ${
                    isUnavailable ? "border-white/50 brightness-50" : ""
                } ${!isLoaded ? "opacity-0" : "opacity-100"}`}
                onLoad={() => {
                    setIsLoaded(true);
                    onLoad();
                }}
                onError={() => {
                    setIsLoaded(true);
                    onLoad();
                }}
            />

            {/* TODO?: find another way to display numbers */}
            {import.meta.env.DEV && (
                <span className="absolute text-white/80 text-shadow-xs text-shadow-black top-1 left-2 text-xs">
                    {
                        (item as CollectibleItem & { order?: number | null })
                            .order
                    }
                </span>
            )}
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-transparent animate-pulse">
                    <div className="spin-slow w-8 h-8 border-2 lg:border-3 border-white/40 border-t-current rounded-full" />
                </div>
            )}
        </div>
    );
}
