export type Language = "es" | "en";

export interface Settings {
    language: Language;
    hoverSound: boolean;
    parallax: boolean;
    username: string;
    level: number;
    lightLevel: number;
}
