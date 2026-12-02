import { useSyncExternalStore } from "react";
import { DEFAULT_SETTINGS, STORAGE_KEY } from "../constants/settings";
import type { Settings } from "../types/settings";
import { normalizeSetting, normalizeSettings } from "../utils/settings";

const listeners = new Set<() => void>();

function load(): Settings {
    try {
        return normalizeSettings(
            JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null"),
        );
    } catch {
        return { ...DEFAULT_SETTINGS };
    }
}

let settings = load();

function emit() {
    listeners.forEach((listener) => listener());
}

function commit(next: Settings) {
    settings = next;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
        // localStorage access unavailable
    }

    emit();
}

function subscribe(listener: () => void) {
    listeners.add(listener);

    return () => {
        listeners.delete(listener);
    };
}

window.addEventListener("storage", (event) => {
    if (event.key !== null && event.key !== STORAGE_KEY) return;

    settings = load();
    emit();
});

export function getSetting<K extends keyof Settings>(key: K): Settings[K] {
    return settings[key];
}

export function useSetting<K extends keyof Settings>(key: K): Settings[K] {
    return useSyncExternalStore(subscribe, () => settings[key]);
}

export function updateSetting<K extends keyof Settings>(
    key: K,
    value: unknown,
) {
    const next = normalizeSetting(key, value, settings[key]);

    if (next === settings[key]) return;

    commit({ ...settings, [key]: next });
}

export function resetSettings() {
    commit({ ...DEFAULT_SETTINGS });
}
