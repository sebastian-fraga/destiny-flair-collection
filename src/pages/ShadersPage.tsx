import ItemCard from "../components/collectible/ItemCard.tsx";
import ItemPlaceholder from "../components/collectible/ItemPlaceholder.tsx";
import ItemTooltipContent from "../components/collectible/ItemTooltipContent.tsx";
import DestinyShaderIcon from "../components/icons/DestinyShaderIcon.tsx";
import Footer from "../components/layout/Footer.tsx";
import ItemSections from "../components/layout/ItemSections.tsx";
import BackButton from "../components/ui/BackButton.tsx";
import Pagination from "../components/ui/Pagination.tsx";
import Parallax from "../components/ui/Parallax.tsx";
import SectionFadeIn from "../components/ui/SectionFadeIn.tsx";
import { MAX_PER_SECTION, SECTIONS_PER_PAGE } from "../constants/sections.ts";
import shadersData from "../data/shaders.json";
import { usePagination } from "../hooks/usePagination.ts";
import "../styles/App.css";
import type { Shader } from "../types/shader.ts";
import { groupSections } from "../utils/groupSections.ts";
import { NO_SECTION, SECTION_ORDER } from "../utils/sections.ts";
import { compareShaders } from "../utils/sortShaders.ts";

const shaders = shadersData as unknown as Shader[];
const sections = groupSections(shaders, {
    order: SECTION_ORDER,
    noSection: NO_SECTION,
    maxPerSection: MAX_PER_SECTION,
    compare: compareShaders,
});

interface Props {
    onNavigateHome: () => void;
}

export default function ShadersPage({ onNavigateHome }: Props) {
    const { page, direction, totalPages, pageItems, goToPage } = usePagination(
        sections,
        SECTIONS_PER_PAGE,
    );

    return (
        <div className="relative">
            <SectionFadeIn />
            <main className="relative flex flex-col">
                <div className="mx-auto w-full -mt-2 mb-6 sm:mb-12">
                    <Pagination
                        page={page}
                        totalPages={totalPages}
                        onChange={goToPage}
                        ariaLabel="Paginación de secciones"
                    />
                </div>

                <Parallax>
                    <header className="flex flex-col items-start gap-6 sm:gap-12 mb-2 relative">
                        <BackButton onNavigateHome={onNavigateHome} />
                        <h1 className="text-3xl uppercase tracking-wide text-white font-medium sm:text-5xl lg:text-6xl">
                            Colección de shaders de Destiny
                        </h1>
                    </header>

                    <ItemSections
                        sections={pageItems}
                        page={page}
                        direction={direction}
                        maxPerSection={MAX_PER_SECTION}
                        renderItem={(shader, onLoad) => (
                            <ItemCard
                                item={shader}
                                onLoad={onLoad}
                                renderTooltip={(item) => (
                                    <ItemTooltipContent
                                        item={item}
                                        typeLabel="Shader"
                                    />
                                )}
                            />
                        )}
                        renderPlaceholder={() => <ItemPlaceholder />}
                    />
                </Parallax>
            </main>

            <Footer onNavigateHome={onNavigateHome} />

            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 overflow-clip w-full"
            >
                <Parallax strength={8} className="absolute inset-0">
                    <div className="absolute left-0 bottom-90 size-full opacity-4">
                        <DestinyShaderIcon className="size-350" />
                    </div>
                </Parallax>
            </div>
        </div>
    );
}
