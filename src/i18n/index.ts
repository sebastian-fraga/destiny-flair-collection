import { getSetting, useSetting } from "../hooks/useSettings";

import type { Language } from "../types/settings";

import { ES } from "./ES";
import { EN } from "./EN";

export type Dictionary = typeof ES;

const dictionaries: Record<Language, Dictionary> = {
    es: ES,
    en: EN,
}

export function useTranslation() {
    const language = useSetting("language")

    return {language, t: dictionaries[language]}
}

export function getTranslation(): Dictionary {
    return dictionaries[getSetting("language")]
}