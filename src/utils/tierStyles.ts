export const tierStyles: Record<string, { text: string; header: string }> = {
    Excepcional: {
        text: "text-[#FFFDF0]",
        header: "bg-[#C7B244]/80",
    },
    Leyenda: {
        text: "text-[#FDF8FF]",
        header: "bg-[#4F3663]/80",
    },
    Peculiar: {
        text: "text-[#F2FFF5]",
        header: "bg-[#567E9D]/80",
    },
    "Poco común": {
        text: "text-[#F2FFF5]",
        header: "bg-[#366F42]/80",
    },
    Común: {
        text: "text-black",
        header: "bg-[#C0BEB7]/90",
    },
};

export const defaultTier = {
    text: "",
    header: "bg-[#C0BEB7]/90",
};
