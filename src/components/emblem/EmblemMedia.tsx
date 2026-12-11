import type { ReactNode } from "react";
import { useSetting } from "../../hooks/useSettings.ts";
import type { Emblem } from "../../types/emblem.ts";
import DestinyLightIcon from "../icons/DestinyLightIcon.tsx";

const BUNGIE = "https://www.bungie.net";

interface Props {
    emblem: Emblem;
    overlay?: ReactNode;
}

export default function EmblemMedia({ emblem, overlay }: Props) {
    const username = useSetting("username");
    const level = useSetting("level");
    const lightLevel = useSetting("lightLevel");

    return (
        <div className="w-full lg:p-4 p-2.5 pb-2">
            <div
                className="p-0.5 pb-0.75"
                style={{ backgroundColor: emblem.color }}
            >
                <div className="relative grid aspect-570/96 w-full grid-cols-[96fr_474fr] grid-rows-[minmax(0,1fr)] overflow-hidden">
                    <div className="overflow-hidden">
                        <img
                            src={`${BUNGIE}${emblem.icon}`}
                            alt=""
                            decoding="async"
                            draggable={false}
                            loading="lazy"
                            className="size-full object-fill"
                        />
                    </div>

                    <div className="relative overflow-hidden">
                        <img
                            src={`${BUNGIE}${emblem.header}`}
                            alt=""
                            decoding="async"
                            draggable={false}
                            loading="lazy"
                            className="size-full object-contain"
                        />

                        <div className="absolute top-1 right-14 left-2">
                            <span className="block truncate text-lg text-white/90 tracking-wide">
                                {username}
                            </span>
                        </div>

                        <div className="absolute right-1.5 top-px">
                            <div className="flex flex-col items-end gap-0">
                                <span className="text-[34px] tracking-tight font-light  leading-none">
                                    {level}
                                </span>
                                <div className="flex items-center gap-0.5 text-[17px] leading-none text-[#DEC857] tracking-tight">
                                    <DestinyLightIcon className="size-2.5" />
                                    <span>{lightLevel}</span>
                                </div>
                            </div>
                        </div>
                    </div>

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

                <div className="mt-1 mx-px h-2 bg-white/10" />
            </div>
        </div>
    );
}
