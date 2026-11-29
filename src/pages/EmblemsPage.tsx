import EmblemCard from "../components/EmblemCard.tsx";
import ItemGrid from "../components/collectible/ItemGrid.tsx";
import Pagination from "../components/Pagination";
import emblemsData from "../data/emblems.json";
import { usePagination } from "../hooks/usePagination.ts";
import "../styles/App.css";
import type { Emblem } from "../types/emblem.ts";

const emblems = emblemsData as unknown as Emblem[];

interface Props {
    onNavigateHome: () => void;
}

export default function EmblemsPage({ onNavigateHome }: Props) {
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
