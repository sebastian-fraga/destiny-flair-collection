import { useState } from "react";
import EmblemsPage from "./pages/EmblemsPage.tsx";
import ShadersPage from "./pages/ShadersPage.tsx";

export default function App() {
    const [page, setPage] = useState<"shaders" | "emblems">("shaders");

    const changePage = (next: "shaders" | "emblems") => {
        setPage(next);
        window.scrollTo({ top: 0 });
    };

    return page === "shaders" ? (
        <ShadersPage onChangePage={changePage} />
    ) : (
        <EmblemsPage onChangePage={changePage} />
    );
}
