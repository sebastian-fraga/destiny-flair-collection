import emblemsData from "../data/emblems.json";
import shadersData from "../data/shaders.json";
import "../styles/App.css";

interface Props {
    onSelect: (next: "shaders" | "emblems") => void;
}

const catalogs = [
    { key: "shaders" as const, label: "Shaders", count: shadersData.length },
    { key: "emblems" as const, label: "Emblemas", count: emblemsData.length },
];

export default function Home({ onSelect }: Props) {
    return (
        <div className="relative">
            <main className="relative flex flex-col">
                <h1 className="text-3xl uppercase tracking-wide text-white font-medium sm:text-5xl lg:text-6xl">
                    Colección de Destiny
                </h1>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {catalogs.map(({ key, label, count }) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => onSelect(key)}
                            className="flex flex-col items-start gap-2 border-3 border-white/20 bg-[#929D9D] px-6 py-8 text-left uppercase tracking-wide text-white transition-colors hover:bg-[#A7B2B2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                            <span className="text-3xl font-medium sm:text-4xl">
                                {label}
                            </span>
                            <span className="text-sm text-white/70">
                                {count} {label.toLowerCase()}
                            </span>
                        </button>
                    ))}
                </div>
            </main>
        </div>
    );
}
