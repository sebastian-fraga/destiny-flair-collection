import { motion } from "framer-motion";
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

const destinyEase = [0.22, 1, 0.36, 1] as const;

const mainVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            delayChildren: 0.25,
            staggerChildren: 0.14,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: destinyEase,
        },
    },
};

export default function Home({ onSelect }: Props) {
    return (
        <div className="relative isolate min-h-screen overflow-hidden bg-(--background-color)">
            <SettingsPanel />

            <motion.a
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.45, ease: destinyEase }}
                href="https://github.com/sebastian-fraga/destiny-flair-collection"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={`${homeIconClasses} left-2 xl:left-4`}
            >
                <GitHubIcon className="xl:size-8 size-6" />
            </motion.a>

            <motion.main
                variants={mainVariants}
                initial="hidden"
                animate="visible"
                className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-6 py-16 sm:px-10"
            >
                <header className="flex w-full flex-col items-center xl:items-start text-center">
                    <motion.h1
                        variants={itemVariants}
                        className="text-4xl font-medium uppercase leading-tight tracking-wider text-white sm:text-6xl lg:text-7xl"
                    >
                        Destiny Flair Collection
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="mt-5 max-w-2lg text-center text-sm leading-relaxed tracking-wide text-white/90 sm:text-lg max-w-70 sm:max-w-full"
                    >
                        Lista de todos los emblemas y shaders de Destiny 1 y
                        cómo conseguirlos.
                    </motion.p>
                </header>

                <motion.section
                    variants={itemVariants}
                    aria-label="Colecciones"
                    className="mt-6 grid w-full max-w-auto grid-cols-1 justify-items-center gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6"
                >
                    {catalogs.map(({ key, label, icon: Icon }) => (
                        <motion.button
                            key={key}
                            type="button"
                            onClick={() => onSelect(key)}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.99 }}
                            transition={{ duration: 0.2, ease: destinyEase }}
                            className={`${catalogButtonClasses} active:scale-[0.995]`}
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
                        </motion.button>
                    ))}
                </motion.section>
            </motion.main>

            <motion.div
                aria-hidden="true"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.85, delay: 0.15, ease: destinyEase }}
                className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center bg-(--background-color)"
            >
                <motion.div
                    initial={{ scale: 0.92, opacity: 0.4 }}
                    animate={{ scale: 1.08, opacity: 0 }}
                    transition={{
                        duration: 0.85,
                        delay: 0.1,
                        ease: destinyEase,
                    }}
                    className="size-40 rounded-full bg-[radial-gradient(circle,hsla(205,75%,82%,0.22),transparent_70%)]"
                />
            </motion.div>

            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
            >
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.1, ease: destinyEase }}
                    className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,hsla(205,75%,82%,0.20),transparent_65%)]"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 0.035, scale: 1, rotate: 360 }}
                    transition={{
                        opacity: { duration: 1.2, ease: destinyEase },
                        scale: { duration: 1.4, ease: destinyEase },
                    }}
                    className="absolute -bottom-20 -left-24"
                >
                    <DestinyVaultIcon className="size-350" />
                </motion.div>

                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,hsl(210,15%,52%)_100%)]" />
            </div>
        </div>
    );
}
