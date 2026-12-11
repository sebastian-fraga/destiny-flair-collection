import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SETTING_LIMITS } from "../../constants/settings.ts";
import {
    resetSettings,
    updateSetting,
    useSetting,
} from "../../hooks/useSettings.ts";
import { homeIconClasses } from "../../utils/homeClasses.ts";
import SettingsIcon from "../icons/SettingsIcon.tsx";
import SettingField from "./SettingField.tsx";

export default function SettingsPanel() {
    const destinyEase = [0.22, 1, 0.36, 1] as const;
    const [open, setOpen] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);

    const username = useSetting("username");
    const level = useSetting("level");
    const lightLevel = useSetting("lightLevel");
    const parallax = useSetting("parallax");
    const hoverSound = useSetting("hoverSound");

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
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45, ease: destinyEase }}
        >
            <button
                ref={triggerRef}
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-label="Ajustes"
                aria-expanded={open}
                aria-controls="settings-panel"
                className={`${homeIconClasses} right-2 xl:right-4`}
            >
                <SettingsIcon className="xl:size-8 size-6" />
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
                        label="Nivel de personaje"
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

                    <label className="flex cursor-pointer items-center justify-between gap-4 text-sm uppercase tracking-wide text-white/90">
                        Efecto parallax
                        <input
                            type="checkbox"
                            checked={parallax}
                            onChange={(event) =>
                                updateSetting("parallax", event.target.checked)
                            }
                            className="size-4 cursor-pointer accent-white"
                        />
                    </label>

                    <label className="flex cursor-pointer items-center justify-between gap-4 text-sm uppercase tracking-wide text-white/90">
                        Sonido al pasar el cursor
                        <input
                            type="checkbox"
                            checked={hoverSound}
                            onChange={(event) =>
                                updateSetting(
                                    "hoverSound",
                                    event.target.checked,
                                )
                            }
                            className="size-4 cursor-pointer accent-white"
                        />
                    </label>

                    <button
                        type="button"
                        onClick={resetSettings}
                        className="self-start text-sm uppercase tracking-wide text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        Restablecer
                    </button>
                </section>
            )}
        </motion.div>
    );
}
