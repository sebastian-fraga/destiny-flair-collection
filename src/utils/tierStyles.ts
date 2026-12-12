export interface TierStyle {
    id: number | null;
    text: string;
    header: string;
}

export const tierStyles: Record<string, TierStyle> = {
    Excepcional: {
        id: 1,
        text: "text-[#FFFDF0]",
        header: "bg-[#f5dd62]/80",
    },
    Leyenda: {
        id: 2,
        text: "text-[#FDF8FF]",
        header: "bg-[#4F3663]/70",
    },
    Peculiar: {
        id: 3,
        text: "text-[#F2FFF5]",
        header: "bg-[#5D84A3]/70",
    },
    "Poco común": {
        id: 4,
        text: "text-[#F2FFF5]",
        header: "bg-[#366F42]/70",
    },
    Común: {
        id: 5,
        text: "text-black",
        header: "bg-[#C0BEB7]/90",
    },
};

export const defaultTier: TierStyle = {
    id: null,
    text: "",
    header: "bg-[#C0BEB7]/90",
};
