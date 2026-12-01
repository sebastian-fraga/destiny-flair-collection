import { useState } from "react";
import EmblemsPage from "./pages/EmblemsPage.tsx";
import Home from "./pages/Home.tsx";
import ShadersPage from "./pages/ShadersPage.tsx";

export default function App() {
    const [page, setPage] = useState<"home" | "emblems" | "shaders">("home");

    const changePage = (next: "home" | "emblems" | "shaders") => {
        setPage(next);
        window.scrollTo({ top: 0 });
    };

    if (page === "home") return <Home onSelect={changePage} />;

    if (page === "emblems")
        return <EmblemsPage onNavigateHome={() => changePage("home")} />;

    return <ShadersPage onNavigateHome={() => changePage("home")} />;
}
