import EmblemCard from "../components/EmblemCard.tsx";
import ItemGrid from "../components/collectible/ItemGrid.tsx";
import Pagination from "../components/Pagination";
import emblemsData from "../data/emblems.json";
import { usePagination } from "../hooks/usePagination.ts";
import "../styles/App.css";
import type { Emblem } from "../types/emblem.ts";

const emblems = emblemsData as unknown as Emblem[];

export interface Props {
    onChangePage: (next: "shaders" | "emblems") => void;
}

export default function EmblemsPage({ onChangePage }: Props) {
    const { page, direction, totalPages, pageItems, goToPage } =
        usePagination(emblems, 60);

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
                    <div className="flex items-end gap-2 flex-wrap">
                        <h1 className="text-3xl uppercase tracking-wide text-white font-medium sm:text-5xl lg:text-6xl">
                            Colección de emblemas de Destiny
                        </h1>
                        <button
                            type="button"
                            onClick={() => onChangePage("shaders")}
                            aria-label="Ver shaders"
                            className="inline-flex items-center gap-1 text-white transition-colors hover:text-white/80"
                        >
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
                                <path d="M20 12H4" />
                                <path d="m10 6-6 6 6 6" />
                            </svg>
                            Shaders
                        </button>
                    </div>
                </header>

                <ItemGrid
                    items={pageItems}
                    page={page}
                    direction={direction}
                    renderItem={(emblem) => <EmblemCard emblem={emblem} />}
                />
            </main>
        </div>
    );
}
