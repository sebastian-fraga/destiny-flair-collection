import DestinyEmblemIcon from "../components/icons/DestinyEmblemIcon";
import DestinyShaderIcon from "../components/icons/DestinyShaderIcon";
import DestinyVaultIcon from "../components/icons/DestinyVaultIcon";
import GitHubIcon from "../components/icons/GitHubIcon.tsx";
import SettingsPanel from "../components/settings/SettingsPanel";
import "../styles/App.css";
import { homeIconClasses } from "../utils/homeIconClasses";

interface Props {
    onSelect: (next: "shaders" | "emblems") => void;
}

const catalogs = [
    {
        key: "emblems" as const,
        label: "Emblemas",
        icon: DestinyEmblemIcon,
    },
    {
        key: "shaders" as const,
        label: "Shaders",
        icon: DestinyShaderIcon,
    },
];

export default function Home({ onSelect }: Props) {
    return (
        <div className="relative">
            <SettingsPanel />
            <a
                href="https://github.com/sebastian-fraga"
                className={`${homeIconClasses} left-4`}
            >
                <GitHubIcon />
            </a>
            <main className="relative flex flex-col">
                <h1 className="text-3xl uppercase tracking-wide text-white font-medium sm:text-5xl lg:text-6xl mt-30">
                    DESTINY FLAIR COLLECTION
                </h1>

                <div className="mt-30 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {catalogs.map(({ key, label, icon: Icon }) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => onSelect(key)}
                            className="group flex flex-col items-center justify-center gap-2 border border-blue-900 bg-linear-120 from-[#29549F]/70 to-[#002E89]/30 hover:from-[#183972]/70 hover:to-[#14336a]/30 px-6 py-8 uppercase tracking-wide text-white transition-colors duration-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white max-w-180 min-h-180 shadow-md rounded-sm"
                        >
                            <Icon className="size-40 sm:size-64 transition-all text-gray-200 group-hover:text-white" />
                            <span className="text-3xl sm:text-4xl tracking-widest transition-all text-gray-200 group-hover:text-white">
                                {label}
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
