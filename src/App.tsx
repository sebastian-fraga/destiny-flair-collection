import { useState } from "react";
import EmblemsPage from "./pages/EmblemsPage.tsx";
import Home from "./pages/Home.tsx";
import ShadersPage from "./pages/ShadersPage.tsx";

export default function App() {
    const [page, setPage] = useState<"home" | "shaders" | "emblems">("home");

    const changePage = (next: "home" | "shaders" | "emblems") => {
        setPage(next);
        window.scrollTo({ top: 0 });
    };

    if (page === "home") return <Home onSelect={changePage} />;
    if (page === "shaders")
        return <ShadersPage onNavigateHome={() => changePage("home")} />;
    return <EmblemsPage onNavigateHome={() => changePage("home")} />;
}
