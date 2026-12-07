import DestinyEmblemIcon from "../components/icons/DestinyEmblemIcon";
import DestinyShaderIcon from "../components/icons/DestinyShaderIcon";
import DestinyVaultIcon from "../components/icons/DestinyVaultIcon";
import GitHubIcon from "../components/icons/GitHubIcon.tsx";
import SettingsPanel from "../components/settings/SettingsPanel";
import "../styles/App.css";
import {
    catalogButtonClasses,
    catalogIconClasses,
    catalogLabelClasses,
    homeIconClasses,
} from "../utils/homeClasses";

interface Props {
    onSelect: (next: "shaders" | "emblems") => void;
}

const catalogs = [
    {
        key: "emblems",
        label: "Emblemas",
        icon: DestinyEmblemIcon,
    },
    {
        key: "shaders",
        label: "Shaders",
        icon: DestinyShaderIcon,
    },
] as const;

export default function Home({ onSelect }: Props) {
    return (
        <div className="relative isolate min-h-screen overflow-hidden bg-(--background-color)">
            <SettingsPanel />

            <a
                href="https://github.com/sebastian-fraga/destiny-flair-collection"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={`${homeIconClasses} left-4`}
            >
                <GitHubIcon />
            </a>

            <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-6 py-16 sm:px-10">
                <header className="flex w-full flex-col items-center text-center">
                    <h1 className="text-4xl font-medium uppercase leading-tight tracking-wider text-white sm:text-6xl lg:text-7xl">
                        Destiny Flair Collection
                    </h1>

                    <p className="mt-5 max-w-lg text-center text-sm leading-relaxed tracking-wide text-white/90 sm:text-base">
                        Cómo conseguir todos los emblemas y shaders de Destiny 1
                    </p>
                </header>

                <section
                    aria-label="Colecciones"
                    className="mt-12 grid w-full max-w-4xl grid-cols-1 justify-items-center gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6"
                >
                    {catalogs.map(({ key, label, icon: Icon }) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => onSelect(key)}
                            className={`${catalogButtonClasses} active:scale-[0.99]`}
                        >
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsla(205,75%,82%,0.18),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                            />

                            <Icon
                                aria-hidden="true"
                                className={catalogIconClasses}
                            />

                            <span className="relative flex flex-col items-center gap-2">
                                <span className={catalogLabelClasses}>
                                    {label}
                                </span>
                            </span>
                        </button>
                    ))}
                </section>
            </main>

            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
            >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,hsla(205,75%,82%,0.20),transparent_65%)]" />

                <div className="absolute -bottom-20 -left-24 opacity-[0.035]">
                    <DestinyVaultIcon className="size-350" />
                </div>

                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,hsl(210,15%,52%)_100%)]" />
            </div>
        </div>
    );
}
