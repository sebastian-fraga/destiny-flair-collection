import { DEFAULT_SETTINGS, SETTING_LIMITS } from "../constants/settings";
import type { Settings } from "../types/settings";

type Normalizers = {
    [K in keyof Settings]: (
        value: unknown,
        fallback: Settings[K],
    ) => Settings[K];
};

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value != null && !Array.isArray(value);
}

function normalizeInteger(
    value: unknown,
    limits: { min: number; max: number },
    fallback: number,
): number {
    if (typeof value !== "number" && typeof value !== "string") return fallback;
    if (typeof value === "string" && value.trim() === "") return fallback;

    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return fallback;

    return Math.min(limits.max, Math.max(limits.min, Math.round(parsed)));
}

const normalizers: Normalizers = {
    language: (value, fallback) =>
        value === "es" || value === "en" ? value : fallback,

    hoverSound: (value, fallback) =>
        typeof value === "boolean" ? value : fallback,

    parallax: (value, fallback) =>
        typeof value === "boolean" ? value : fallback,

    username: (value) => {
        if (typeof value !== "string") return DEFAULT_SETTINGS.username;

        const name = Array.from(value.trim())
            .slice(0, SETTING_LIMITS.username.maxLength)
            .join("")
            .trim();

        return name || DEFAULT_SETTINGS.username;
    },

    level: (value, fallback) =>
        normalizeInteger(value, SETTING_LIMITS.level, fallback),

    lightLevel: (value, fallback) =>
        normalizeInteger(value, SETTING_LIMITS.lightLevel, fallback),
};

export function normalizeSetting<K extends keyof Settings>(
    key: K,
    value: unknown,
    fallback: Settings[K],
): Settings[K] {
    return normalizers[key](value, fallback);
}

export function normalizeSettings(raw: unknown): Settings {
    const source = isRecord(raw) ? raw : {};

    return {
        language: normalizers.language(
            source.language,
            DEFAULT_SETTINGS.language,
        ),
        hoverSound: normalizers.hoverSound(
            source.hoverSound,
            DEFAULT_SETTINGS.hoverSound,
        ),
        parallax: normalizers.parallax(
            source.parallax,
            DEFAULT_SETTINGS.parallax,
        ),
        username: normalizers.username(
            source.username,
            DEFAULT_SETTINGS.username,
        ),
        level: normalizers.level(source.level, DEFAULT_SETTINGS.level),
        lightLevel: normalizers.lightLevel(
            source.lightLevel,
            DEFAULT_SETTINGS.lightLevel,
        ),
    };
}
