import { readFileSync } from "node:fs";

const file = "src/data/emblem-overrides.json";
const data = JSON.parse(readFileSync(file, "utf-8"));

const promotional = Object.values(data).filter(
    (item) => item.section === "Promocional",
);

const grouped = Object.groupBy(promotional, (item) => item.order);

const duplicates = Object.entries(grouped)
    .filter(([, items]) => items.length > 1)
    .sort(([a], [b]) => Number(a) - Number(b));

for (const [order, items] of duplicates) {
    console.log(`\nOrder ${order} (${items.length} emblemas):`);

    for (const item of items) {
        console.log(`  - ${item.name ?? item.id}`);
    }
}

console.log(`\nTotal de órdenes duplicados: ${duplicates.length}`);
