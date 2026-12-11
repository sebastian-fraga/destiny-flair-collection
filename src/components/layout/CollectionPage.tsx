import { useState, type ReactNode } from "react";
import {
    MAX_PER_SECTION,
    SECTIONS_PER_PAGE,
} from "../../constants/sections.ts";
import { usePagination } from "../../hooks/usePagination.ts";
import type { Sectioned } from "../../types/collectible.ts";
import type { Section } from "../../utils/groupSections.ts";
import BackButton from "../ui/BackButton.tsx";
import Pagination from "../ui/Pagination.tsx";
import Parallax from "../ui/Parallax.tsx";
import SectionFadeIn from "../ui/SectionFadeIn.tsx";
import Footer from "./Footer.tsx";
import ItemSections from "./ItemSections.tsx";

interface CollectionPageProps<T extends Sectioned> {
    items: Section<T>[];
    title: string;
    ariaLabel: string;
    onNavigateHome: () => void;
    renderItem: (
        item: T,
        onLoad: () => void,
        canShowTooltip: boolean,
    ) => ReactNode;
    renderPlaceholder: () => ReactNode;
    backgroundIcon: ReactNode;
}

export default function CollectionPage<T extends Sectioned>({
    items,
    title,
    ariaLabel,
    onNavigateHome,
    renderItem,
    renderPlaceholder,
    backgroundIcon,
}: CollectionPageProps<T>) {
    const { page, direction, totalPages, pageItems, goToPage } = usePagination(
        items,
        SECTIONS_PER_PAGE,
    );

    const [fadeInComplete, setFadeInComplete] = useState(false);

    return (
        <div className="relative">
            <SectionFadeIn onComplete={() => setFadeInComplete(true)} />

            <main className="relative flex flex-col">
                <div className="mx-auto w-full -mt-2 mb-6 sm:mb-12">
                    <Pagination
                        page={page}
                        totalPages={totalPages}
                        onChange={goToPage}
                        ariaLabel={ariaLabel}
                    />
                </div>

                <Parallax>
                    <header className="flex flex-col items-start gap-8 sm:gap-12 mb-2 relative">
                        <BackButton onNavigateHome={onNavigateHome} />

                        <h1 className="text-2xl uppercase tracking-wide text-white font-medium sm:text-5xl lg:text-6xl">
                            {title}
                        </h1>
                    </header>

                    <ItemSections
                        sections={pageItems}
                        page={page}
                        direction={direction}
                        canShowTooltip={fadeInComplete}
                        maxPerSection={MAX_PER_SECTION}
                        renderItem={renderItem}
                        renderPlaceholder={renderPlaceholder}
                    />
                </Parallax>
            </main>

            <Footer onNavigateHome={onNavigateHome} />

            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 overflow-clip w-full"
            >
                <Parallax strength={8} className="absolute inset-0">
                    <div className="absolute lg:left-0 right-30 lg:bottom-90 bottom-0 size-full opacity-4">
                        {backgroundIcon}
                    </div>
                </Parallax>
            </div>
        </div>
    );
}
