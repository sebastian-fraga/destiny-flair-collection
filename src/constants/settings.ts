import type { Settings } from "../types/settings";
import { detectLanguage } from "./languages";

export const STORAGE_KEY = "destiny-flair-collection:settings";

export const DEFAULT_USERNAMES: Record<Settings["language"], string> = {
    es: "Guardián",
    en: "Guardian",
};

const initialLanguage = detectLanguage();

export const DEFAULT_SETTINGS: Settings = {
    language: initialLanguage,
    hoverSound: true,
    parallax: true,
    username: DEFAULT_USERNAMES[initialLanguage],
    level: 40,
    lightLevel: 400,
};

export const SETTING_LIMITS = {
    username: { maxLength: 25 },
    level: { min: 1, max: 40 },
    lightLevel: { min: 5, max: 400 },
};
