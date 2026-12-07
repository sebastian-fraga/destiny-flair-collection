import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import EmblemsPage from "./pages/EmblemsPage.tsx";
import Home from "./pages/Home.tsx";
import ShadersPage from "./pages/ShadersPage.tsx";

const favicons = {
    home: {
        light: "/icons/favicons/home-black.svg",
        dark: "/icons/favicons/home-white.svg",
    },
    emblems: {
        light: "/icons/favicons/emblem-black.svg",
        dark: "/icons/favicons/emblem-white.svg",
    },
    shaders: {
        light: "/icons/favicons/shader-black.svg",
        dark: "/icons/favicons/shader-white.svg",
    },
};

const titles = {
    home: "Destiny Flair Collection | Cómo conseguir todos los emblemas y shaders de Destiny 1",
    emblems: "Emblemas | Destiny Flair Collection",
    shaders: "Shaders | Destiny Flair Collection",
};

export default function App() {
    const [page, setPage] = useState<"home" | "emblems" | "shaders">("home");

    const changePage = (next: "home" | "emblems" | "shaders") => {
        setPage(next);
        window.scrollTo({ top: 0 });
    };

    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

        const updateFavicon = () => {
            const favicon =
                document.querySelector<HTMLLinkElement>('link[rel="icon"]');

            if (favicon) {
                const theme = mediaQuery.matches ? "dark" : "light";
                favicon.href = favicons[page][theme];
            }
        };

        updateFavicon();

        mediaQuery.addEventListener("change", updateFavicon);

        return () => {
            mediaQuery.removeEventListener("change", updateFavicon);
        };
    }, [page]);

    useEffect(() => {
        document.title = titles[page];
    }, [page]);

    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.div
                key={page}
                initial={false}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
            >
                {page === "home" ? (
                    <Home onSelect={changePage} />
                ) : page === "emblems" ? (
                    <EmblemsPage onNavigateHome={() => changePage("home")} />
                ) : (
                    <ShadersPage onNavigateHome={() => changePage("home")} />
                )}
            </motion.div>
        </AnimatePresence>
    );
}
