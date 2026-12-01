import type { ReactNode } from "react";
import type { Emblem } from "../../types/emblem.ts";
import DestinyLightIcon from "../icons/DestinyLightIcon.tsx";

const BUNGIE = "https://www.bungie.net";

interface Props {
    emblem: Emblem;
    overlay?: ReactNode;
}

export default function EmblemMedia({ emblem, overlay }: Props) {
    return (
        <div className="relative aspect-570/96 w-full p-4">
            <div className="grid h-[95%] min-h-0 grid-cols-[96fr_474fr] overflow-hidden">
                <div className="overflow-hidden">
                    <img
                        src={`${BUNGIE}${emblem.icon}`}
                        alt=""
                        decoding="async"
                        draggable={false}
                        className="size-full object-cover"
                    />
                </div>

                <div className="relative">
                    <img
                        src={`${BUNGIE}${emblem.header}`}
                        alt=""
                        decoding="async"
                        draggable={false}
                        className="size-full object-contain"
                    />

                    <div className="absolute top-1.25 left-2.5">
                        <span className="text-lg">Guardian</span>
                    </div>

                    <div className="absolute right-2 top-px">
                        <div className="flex flex-col items-end">
                            <span className="text-3xl leading-none">40</span>
                            <div className="flex items-center gap-0.5 text-base leading-none text-[#DEC857]">
                                <DestinyLightIcon className="size-3" />
                                <span>400</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute inset-x-4.5 bottom-5.5 h-1.5 bg-white/15" />

            <div
                data-overlay-slot=""
                className={`pointer-events-none absolute inset-0 flex items-end p-2 text-[13px]/4 text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.9)] ${
                    overlay
                        ? "bg-linear-to-t from-black/80 via-black/25 to-transparent"
                        : ""
                }`}
            >
                {overlay}
            </div>
        </div>
    );
}
