import type { ReactNode } from "react";
import { useState } from "react";
import { useTranslation } from "../../i18n/index.ts";
import type { Sectioned } from "../../types/collectible.ts";
import type { Section } from "../../utils/groupSections.ts";
import { toRoman } from "../../utils/roman.ts";
import PageTransition from "../collectible/PageTransition.tsx";

interface Props<T extends Sectioned> {
    sections: Section<T>[];
    page: number;
    direction: 1 | -1;
    maxPerSection: number;
    renderItem: (
        item: T,
        onLoad: () => void,
        canShowTooltip: boolean,
    ) => ReactNode;
    canShowTooltip: boolean;
    renderPlaceholder: () => ReactNode;
}

export default function ItemSections<T extends Sectioned>({
    sections,
    page,
    direction,
    maxPerSection,
    renderItem,
    canShowTooltip,
    renderPlaceholder,
}: Props<T>) {
    const { t } = useTranslation();

    const [loadingState, setLoadingState] = useState({
        page,
        loadedItems: new Set<number>(),
    });

    const handleItemLoad = (hash: number) => {
        setLoadingState((prev) => ({
            page,
            loadedItems: new Set(
                prev.page === page ? prev.loadedItems : [],
            ).add(hash),
        }));
    };

    const loadedItems =
        loadingState.page === page
            ? loadingState.loadedItems
            : new Set<number>();

    const getTitle = (section: Section<T>) => {
        const baseName =
            section.id !== null
                ? t.common.sections[
                      section.id as keyof typeof t.common.sections
                  ]
                : section.name;

        return section.part === 1
            ? baseName
            : `${baseName} ${toRoman(section.part)}`;
    };

    return (
        <div className="relative pb-12 lg:pb-0">
            <PageTransition
                page={page}
                direction={direction}
                className="mt-4 z-10 grid grid-cols-1 gap-y-8 lg:grid-cols-2 lg:gap-x-8 relative"
            >
                {sections.map((section) => {
                    const sectionKey = `${section.id ?? section.name}-${section.part}`;

                    const padded = [
                        ...section.items,
                        ...Array(maxPerSection - section.items.length).fill(
                            null,
                        ),
                    ];

                    const isSectionLoading = section.items.some(
                        (item) => !loadedItems.has(item.hash),
                    );

                    return (
                        <section
                            key={sectionKey}
                            className="w-full max-w-200 min-w-0 group"
                        >
                            <h2 className="lg:text-xl text-base font-medium uppercase tracking-wide text-slate-200/90 group-hover:text-white/90 transition-colors duration-300 relative flex lg:block items-center gap-2">
                                {isSectionLoading && (
                                    <span className="lg:absolute block -left-6 top-1.5 size-4 rounded-full border-[3px] border-transparent border-y-slate-200/90 border-l-slate-200/90 animate-[spin_2s_linear_infinite]" />
                                )}
                                {getTitle(section)}
                            </h2>
                            <div className="w-full bg-slate-200 h-0.5 mb-2 group-hover:bg-white/90 transition-colors duration-300"></div>
                            <ul className="grid max-w-200 grid-cols-6 gap-1.5">
                                {padded.map((item, i) => (
                                    <li
                                        key={
                                            item
                                                ? item.hash
                                                : `${sectionKey}-placeholder-${i}`
                                        }
                                    >
                                        {item
                                            ? renderItem(
                                                  item,
                                                  () =>
                                                      handleItemLoad(item.hash),
                                                  canShowTooltip,
                                              )
                                            : renderPlaceholder()}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    );
                })}
            </PageTransition>
        </div>
    );
}
