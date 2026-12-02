import type { ReactNode } from "react";
import type { Sectioned } from "../../types/collectible.ts";
import type { Section } from "../../utils/groupSections.ts";
import PageTransition from "../collectible/PageTransition.tsx";
import LeftDecoration from "../ui/LeftDecoration.tsx";

interface Props<T extends Sectioned> {
    sections: Section<T>[];
    page: number;
    direction: 1 | -1;
    maxPerSection: number;
    renderItem: (item: T) => ReactNode;
    renderPlaceholder: () => ReactNode;
}

export default function ItemSections<T extends Sectioned>({
    sections,
    page,
    direction,
    maxPerSection,
    renderItem,
    renderPlaceholder,
}: Props<T>) {
    return (
        <PageTransition
            page={page}
            direction={direction}
            className="mt-4 grid grid-cols-1 gap-y-8 lg:grid-cols-2 justify-items-start relative"
        >
            {sections.map((section, sectionIndex) => {
                const padded = [
                    ...section.items,
                    ...Array(maxPerSection - section.items.length).fill(null),
                ];

                return (
                    <section
                        key={`${section.title}-${sectionIndex}`}
                        className="max-w-200 group"
                    >
                        <h2 className="text-xl font-medium uppercase tracking-wide text-slate-200/90 group-hover:text-white/90 transition-colors duration-300">
                            {section.title}
                        </h2>
                        <div className="w-full bg-slate-200 h-0.5 mb-2 group-hover:bg-white/90 transition-colors duration-300"></div>
                        <ul className="grid max-w-200 grid-cols-6 gap-1.5">
                            {padded.map((item, i) => (
                                <li
                                    key={
                                        item
                                            ? item.hash
                                            : `${section.title}-${sectionIndex}-placeholder-${i}`
                                    }
                                >
                                    {item
                                        ? renderItem(item)
                                        : renderPlaceholder()}
                                </li>
                            ))}
                        </ul>
                    </section>
                );
            })}

            <LeftDecoration />
        </PageTransition>
    );
}
