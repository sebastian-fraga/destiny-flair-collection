import type { Language } from "../types/settings";

export const LANGUAGES: readonly Language[] = ["es", "en"];

export const FALLBACK_LANGUAGE: Language = "en";

export const LANGUAGE_OPTIONS: { value: Language; text: string }[] = [
    { value: "es", text: "Español" },
    { value: "en", text: "English" },
];

export function isLanguage(value: unknown): value is Language {
    return LANGUAGES.includes(value as Language);
}

export function detectLanguage(): Language {
    if (typeof navigator === "undefined") return FALLBACK_LANGUAGE;

    const preferred = navigator.languages?.length
        ? navigator.languages
        : [navigator.language];

    for (const tag of preferred) {
        const base = tag?.toLowerCase().split("-")[0];

        if (isLanguage(base)) return base;
    }

    return FALLBACK_LANGUAGE;
}
