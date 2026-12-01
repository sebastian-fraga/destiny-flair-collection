import DestinyEmblemIcon from "../components/icons/DestinyEmblemIcon";
import DestinyShaderIcon from "../components/icons/DestinyShaderIcon";
import DestinyVaultIcon from "../components/icons/DestinyVaultIcon";
import emblemsData from "../data/emblems.json";
import shadersData from "../data/shaders.json";
import "../styles/App.css";

interface Props {
    onSelect: (next: "shaders" | "emblems") => void;
}

const catalogs = [
    {
        key: "emblems" as const,
        label: "Emblemas",
        icon: DestinyEmblemIcon,
        count: emblemsData.length,
    },
    {
        key: "shaders" as const,
        label: "Shaders",
        icon: DestinyShaderIcon,
        count: shadersData.length,
    },
];

export default function Home({ onSelect }: Props) {
    return (
        <div className="relative">
            <main className="relative flex flex-col">
                <h1 className="text-3xl uppercase tracking-wide text-white font-medium sm:text-5xl lg:text-6xl mt-30">
                    DESTINY FLAIR COLLECTION
                </h1>

                <div className="mt-30 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {catalogs.map(({ key, label, count, icon: Icon }) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => onSelect(key)}
                            className="group flex flex-col items-center justify-center gap-2 border border-black/40 bg-linear-120 from-[#29549F]/70 to-[#002E89]/70 hover:from-[#183972]/70 hover:to-[#14336a]/70 px-6 py-8 uppercase tracking-wide text-white transition-colors duration-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white max-w-180 min-h-180 shadow-md"
                        >
                            <Icon className="size-40 sm:size-64 group-hover:brightness-80 group-focus-visible:brightness-80 transition-all" />
                            <span className="text-3xl font-medium sm:text-4xl tracking-wider">
                                {label}
                            </span>
                            <span className="text-sm text-white/70">
                                {count} {label.toLowerCase()}
                            </span>
                        </button>
                    ))}
                </div>
            </main>
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 overflow-clip w-full"
            >
                <div className="absolute left-0 bottom-90 size-full opacity-4">
                    <DestinyVaultIcon className="size-350" />
                </div>
            </div>
        </div>
    );
}
