import ItemCard from "../components/collectible/ItemCard.tsx";
import ItemPlaceholder from "../components/collectible/ItemPlaceholder.tsx";
import ItemTooltipContent from "../components/collectible/ItemTooltipContent.tsx";
import EmblemMedia from "../components/emblem/EmblemMedia.tsx";
import DestinyEmblemIcon from "../components/icons/DestinyEmblemIcon.tsx";
import Footer from "../components/layout/Footer.tsx";
import ItemSections from "../components/layout/ItemSections.tsx";
import Pagination from "../components/ui/Pagination.tsx";
import SectionFadeIn from "../components/ui/SectionFadeIn.tsx";
import { MAX_PER_SECTION, SECTIONS_PER_PAGE } from "../constants/sections.ts";
import emblemsData from "../data/emblems.json";
import { usePagination } from "../hooks/usePagination.ts";
import "../styles/App.css";
import type { TooltipContext } from "../types/collectible.ts";
import type { Emblem } from "../types/emblem.ts";
import {
    compareEmblems,
    EMBLEM_SECTION_ORDER,
} from "../utils/emblemSections.ts";
import { groupSections } from "../utils/groupSections.ts";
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

export default function EmblemsPage({ onNavigateHome }: Props) {
    const { page, direction, totalPages, pageItems, goToPage } = usePagination(
        sections,
        SECTIONS_PER_PAGE,
    );

    return (
        <div className="relative">
            <SectionFadeIn />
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
                    renderItem={(emblem) => (
                        <ItemCard
                            item={emblem}
                            renderTooltip={(item, context: TooltipContext) => (
                                <ItemTooltipContent
                                    item={item}
                                    typeLabel="Emblema"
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
            </main>

            <Footer onNavigateHome={onNavigateHome} />
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 overflow-clip w-full"
            >
                <div className="absolute left-0 bottom-90 size-full opacity-4">
                    <DestinyEmblemIcon className="size-350" />
                </div>
            </div>
        </div>
    );
}
