import { useEffect, useRef, useState } from "react";
import type { ComponentProps } from "react";
import { SETTING_LIMITS } from "../../constants/settings.ts";
import {
    resetSettings,
    updateSetting,
    useSetting,
} from "../../hooks/useSettings.ts";
import SettingsIcon from "../icons/SettingsIcon.tsx";

interface FieldProps extends Omit<
    ComponentProps<"input">,
    "value" | "onChange"
> {
    label: string;
    hint: string;
    value: string | number;
    onChange: (raw: string) => void;
}

function SettingField({
    label,
    hint,
    value,
    onChange,
    ...inputProps
}: FieldProps) {
    const [draft, setDraft] = useState<string | null>(null);

    return (
        <label className="flex flex-col gap-1.5 text-sm uppercase tracking-wide text-white/90">
            <span>
                {label}{" "}
                <span className="normal-case text-white/50">({hint})</span>
            </span>
            <input
                {...inputProps}
                value={draft ?? value}
                onChange={(event) => {
                    setDraft(event.target.value);
                    onChange(event.target.value);
                }}
                onBlur={() => setDraft(null)}
                className="w-full rounded-sm border border-white/20 bg-white/5 px-3 py-2 text-base tracking-normal text-white transition-colors hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            />
        </label>
    );
}

export default function SettingsPanel() {
    const [open, setOpen] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);

    const username = useSetting("username");
    const level = useSetting("level");
    const lightLevel = useSetting("lightLevel");

    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;

            setOpen(false);
            triggerRef.current?.focus();
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [open]);

    return (
        <>
            <button
                ref={triggerRef}
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-label="Ajustes"
                aria-expanded={open}
                aria-controls="settings-panel"
                className="fixed top-4 right-4 z-40 text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
                <SettingsIcon className="size-8" />
            </button>

            {open && (
                <section
                    id="settings-panel"
                    aria-labelledby="settings-title"
                    className="fixed top-16 right-4 z-40 flex max-h-[calc(100dvh-5rem)] w-80 max-w-[calc(100vw-2rem)] flex-col gap-5 overflow-y-auto rounded-sm border border-white/10 bg-black/85 p-5 backdrop-blur-xs"
                >
                    <h2
                        id="settings-title"
                        className="text-xl font-medium uppercase tracking-wide text-white/90"
                    >
                        Ajustes
                    </h2>

                    <SettingField
                        label="Nombre"
                        hint={`máx. ${SETTING_LIMITS.username.maxLength} caracteres`}
                        type="text"
                        maxLength={SETTING_LIMITS.username.maxLength}
                        autoComplete="off"
                        spellCheck={false}
                        value={username}
                        onChange={(raw) => updateSetting("username", raw)}
                    />

                    <SettingField
                        label="Nivel"
                        hint={`${SETTING_LIMITS.level.min}–${SETTING_LIMITS.level.max}`}
                        type="number"
                        inputMode="numeric"
                        min={SETTING_LIMITS.level.min}
                        max={SETTING_LIMITS.level.max}
                        step={1}
                        value={level}
                        onChange={(raw) => updateSetting("level", raw)}
                    />

                    <SettingField
                        label="Nivel de luz"
                        hint={`${SETTING_LIMITS.lightLevel.min}–${SETTING_LIMITS.lightLevel.max}`}
                        type="number"
                        inputMode="numeric"
                        min={SETTING_LIMITS.lightLevel.min}
                        max={SETTING_LIMITS.lightLevel.max}
                        step={1}
                        value={lightLevel}
                        onChange={(raw) => updateSetting("lightLevel", raw)}
                    />

                    <button
                        type="button"
                        onClick={resetSettings}
                        className="self-start text-sm uppercase tracking-wide text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        Restablecer
                    </button>
                </section>
            )}
        </>
    );
}
