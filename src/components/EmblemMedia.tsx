import type { ReactNode } from "react";
import type { Emblem } from "../types/emblem.ts";

const BUNGIE = "https://www.bungie.net";

interface Props {
    emblem: Emblem;
    overlay?: ReactNode;
}

export default function EmblemMedia({ emblem, overlay }: Props) {
    return (
        <div className="relative grid aspect-[570/96] w-full grid-cols-[96fr_474fr] bg-black">
            <img
                src={`${BUNGIE}${emblem.icon}`}
                alt=""
                decoding="async"
                draggable={false}
                className="size-full object-cover"
            />
            <img
                src={`${BUNGIE}${emblem.header}`}
                alt=""
                decoding="async"
                draggable={false}
                className="size-full object-cover"
            />
            <div
                data-overlay-slot=""
                className={`pointer-events-none absolute inset-0 flex items-end p-2 text-[13px]/4 text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.9)] ${
                    overlay
                        ? "bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                        : ""
                }`}
            >
                {overlay}
            </div>
        </div>
    );
}
