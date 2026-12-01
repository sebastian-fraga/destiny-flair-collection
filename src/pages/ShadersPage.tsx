import DestinyShaderIcon from "../components/icons/DestinyShaderIcon.tsx";
import Footer from "../components/layout/Footer.tsx";
import ShaderSections, {
    SECTIONS_PER_PAGE,
} from "../components/shader/ShaderSections.tsx";
import Pagination from "../components/ui/Pagination.tsx";
import SectionFadeIn from "../components/ui/SectionFadeIn.tsx";
import shadersData from "../data/shaders.json";
import { usePagination } from "../hooks/usePagination.ts";
import "../styles/App.css";
import type { Shader } from "../types/shader.ts";
import { buildSections } from "../utils/groupShaders.ts";

const shaders = shadersData as unknown as Shader[];
const sections = buildSections(shaders);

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
                <header className="flex flex-col items-start gap-6 sm:gap-12 mb-2 -mt-2 relative">
                    <div className="mx-auto w-full">
                        <Pagination
                            page={page}
                            totalPages={totalPages}
                            onChange={goToPage}
                            ariaLabel="Paginación de secciones"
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
                        Colección de shaders de Destiny
                    </h1>
                </header>

                <ShaderSections
                    sections={pageItems}
                    page={page}
                    direction={direction}
                />
            </main>
            <Footer onNavigateHome={onNavigateHome} />
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 overflow-clip w-full"
            >
                <div className="absolute left-0 bottom-90 size-full opacity-4">
                    <DestinyShaderIcon className="size-350" />
                </div>
            </div>
        </div>
    );
}
