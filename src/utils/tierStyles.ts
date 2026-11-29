export const tierStyles: Record<
    string,
    { text: string; header: string }
> = {
    Leyenda: {
        text: "text-purple-400",
        header: "bg-[#4F3663]/80",
    },
    Peculiar: {
        text: "text-green-400",
        header: "bg-[#567E9D]/80",
    },
    "Poco común": {
        text: "text-green-400",
        header: "bg-[#366F42]/80",
    },
    Excepcional: {
        text: "text-yellow-400",
        header: "bg-[#B45309]/80",
    },
};

export const defaultTier = {
    text: "text-zinc-400",
    header: "bg-zinc-700",
};
