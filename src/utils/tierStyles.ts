export const tierStyles: Record<string, { text: string; header: string }> = {
    Excepcional: {
        text: "text-[#FFFDF0]",
        header: "bg-[#f5dd62]/80",
    },
    Leyenda: {
        text: "text-[#FDF8FF]",
        header: "bg-[#4F3663]/70",
    },
    Peculiar: {
        text: "text-[#F2FFF5]",
        header: "bg-[#5D84A3]/70",
    },
    "Poco común": {
        text: "text-[#F2FFF5]",
        header: "bg-[#366F42]/70",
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
