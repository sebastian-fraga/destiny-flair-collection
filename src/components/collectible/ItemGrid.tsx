import PageTransition from "./PageTransition.tsx";
import type { CollectibleItem } from "../../types/collectible.ts";
import type { ReactNode } from "react";

interface ItemGridProps<T extends CollectibleItem> {
    items: T[];
    page: number;
    direction: 1 | -1;
    renderItem: (item: T) => ReactNode;
}

export default function ItemGrid<T extends CollectibleItem>({
    items,
    page,
    direction,
    renderItem,
}: ItemGridProps<T>) {
    return (
        <PageTransition
            page={page}
            direction={direction}
            className="grid max-w-200 grid-cols-6 gap-1.5"
        >
            <ul>
                {items.map((item) => (
                    <li key={item.hash}>
                        {renderItem(item)}
                    </li>
                ))}
            </ul>
        </PageTransition>
    );
}
