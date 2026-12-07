import type { Settings } from "../types/settings";

export const STORAGE_KEY = "destiny-flair-collection:settings";

export const DEFAULT_SETTINGS: Settings = {
    language: "es",
    hoverSound: false,
    parallax: true,
    username: "Guardián",
    level: 40,
    lightLevel: 400,
};

export const SETTING_LIMITS = {
    username: { maxLength: 25 },
    level: { min: 1, max: 40 },
    lightLevel: { min: 5, max: 400 },
};
