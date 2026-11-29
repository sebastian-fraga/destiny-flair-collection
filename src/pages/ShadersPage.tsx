import DestinyShaderIcon from "../components/DestinyShaderIcon.tsx";
import Pagination from "../components/Pagination";
import ShaderSections, { SECTIONS_PER_PAGE } from "../components/ShaderSections";
import shadersData from "../data/shaders.json";
import { usePagination } from "../hooks/usePagination.ts";
import "../styles/App.css";
import type { Shader } from "../types/shader.ts";
import { buildSections } from "../utils/groupShaders.ts";

const shaders = shadersData as unknown as Shader[];
const sections = buildSections(shaders);

export interface Props {
    onChangePage: (next: "shaders" | "emblems") => void;
}

export default function ShadersPage({ onChangePage }: Props) {
    const { page, direction, totalPages, pageItems, goToPage } =
        usePagination(sections, SECTIONS_PER_PAGE);

    return (
        <div className="relative">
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
                    <div className="flex items-end gap-2 flex-wrap">
                        <h1 className="text-3xl uppercase tracking-wide text-white font-medium sm:text-5xl lg:text-6xl">
                            Colección de shaders de Destiny
                        </h1>
                        <button
                            type="button"
                            onClick={() => onChangePage("emblems")}
                            aria-label="Ver emblemas"
                            className="inline-flex items-center gap-1 text-white transition-colors hover:text-white/80"
                        >
                            Emblemas
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={1.5}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="size-5 shrink-0"
                            >
                                <path d="M4 12h16" />
                                <path d="m14 6 6 6-6 6" />
                            </svg>
                        </button>
                    </div>
                </header>

                <ShaderSections
                    sections={pageItems}
                    page={page}
                    direction={direction}
                />
            </main>

            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 overflow-clip"
            >
                <div className="absolute left-0 top-25 size-60 opacity-2">
                    <DestinyShaderIcon />
                </div>
            </div>
        </div>
    );
}
