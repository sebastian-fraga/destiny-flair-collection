import EmblemCard from "../components/EmblemCard.tsx";
import DestinyEmblemIcon from "../components/icons/DestinyEmblemIcon.tsx";
import ItemSections from "../components/ItemSections.tsx";
import Pagination from "../components/Pagination";
import emblemsData from "../data/emblems.json";
import { usePagination } from "../hooks/usePagination.ts";
import "../styles/App.css";
import type { Emblem } from "../types/emblem.ts";
import {
    compareEmblems,
    EMBLEM_SECTION_ORDER,
} from "../utils/emblemSections.ts";
import { groupSections } from "../utils/groupSections.ts";
import { MAX_PER_SECTION } from "../utils/groupShaders.ts";
import { NO_SECTION } from "../utils/sections.ts";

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

function EmblemPlaceholder() {
    return (
        <div className="relative aspect-square w-full bg-transparent">
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white/20" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white/20" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white/20" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/20" />
        </div>
    );
}

export default function EmblemsPage({ onNavigateHome }: Props) {
    const { page, direction, totalPages, pageItems, goToPage } = usePagination(
        sections,
        5,
    );

    return (
        <div className="relative">
            <main className="relative flex flex-col">
                <header className="flex flex-col items-start gap-6 sm:gap-12 mb-2 -mt-2 relative">
                    <div className="mx-auto w-full">
                        <Pagination
                            page={page}
                            totalPages={totalPages}
                            onChange={goToPage}
                            ariaLabel="Paginación de emblemas"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={onNavigateHome}
                        className="-mb-4 self-start text-sm uppercase tracking-wide text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        Inicio
                    </button>
                    <h1 className="text-3xl uppercase tracking-wide text-white font-medium sm:text-5xl lg:text-6xl">
                        Colección de emblemas de Destiny
                    </h1>
                </header>

                <ItemSections
                    sections={pageItems}
                    page={page}
                    direction={direction}
                    maxPerSection={MAX_PER_SECTION}
                    renderItem={(emblem) => <EmblemCard emblem={emblem} />}
                    renderPlaceholder={() => <EmblemPlaceholder />}
                />
            </main>

            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 overflow-clip"
            >
                <div className="absolute left-0 top-25 size-60 opacity-2">
                    <DestinyEmblemIcon />
                </div>
            </div>
        </div>
    );
}
