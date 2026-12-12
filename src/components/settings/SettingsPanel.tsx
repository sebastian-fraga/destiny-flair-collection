import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { LANGUAGE_OPTIONS } from "../../constants/languages.ts";
import {
    DEFAULT_SETTINGS,
    DEFAULT_USERNAMES,
    SETTING_LIMITS,
} from "../../constants/settings.ts";
import {
    resetSettings,
    updateSetting,
    useSetting,
} from "../../hooks/useSettings.ts";
import { useTranslation } from "../../i18n/index.ts";
import {
    homeIconClasses,
    settingSectionClasses,
} from "../../utils/homeClasses.ts";
import SettingsIcon from "../icons/SettingsIcon.tsx";
import Key from "../ui/Key.tsx";
import SettingField from "./SettingField.tsx";
import SettingToggle from "./SettingToggle.tsx";

export default function SettingsPanel() {
    const destinyEase = [0.22, 1, 0.36, 1] as const;
    const [open, setOpen] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);

    const { t, language } = useTranslation();

    const username = useSetting("username");
    const level = useSetting("level");
    const lightLevel = useSetting("lightLevel");
    const parallax = useSetting("parallax");
    const hoverSound = useSetting("hoverSound");

    const onOffOptions = [
        { value: true, text: t.home.settings.on },
        { value: false, text: t.home.settings.off },
    ];

    const handleLanguageChange = (next: typeof language) => {
        const isDefaultName =
            Object.values(DEFAULT_USERNAMES).includes(username);

        updateSetting("language", next);

        if (isDefaultName) {
            updateSetting("username", DEFAULT_USERNAMES[next]);
        }
    };

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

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
                aria-label={t.home.settings.title}
                aria-expanded={open}
                aria-controls="settings-panel"
                className={`${homeIconClasses} right-2 xl:right-4 ${open ? "text-white!" : ""}`}
            >
                <SettingsIcon className="xl:size-8 size-6" />
            </button>

            {open && (
                <section
                    id="settings-panel"
                    aria-labelledby="settings-title"
                    className="fixed top-20 right-6 z-40 flex max-h-[calc(100dvh-6rem)] w-90 max-w-[calc(100vw-2rem)] flex-col gap-6 overflow-y-auto rounded-sm bg-black/85 p-5 backdrop-blur-xs"
                >
                    <h2
                        id="settings-title"
                        className="text-xl font-medium uppercase tracking-wide text-white/90"
                    >
                        {t.home.settings.title}
                    </h2>

                    <div className="flex flex-col gap-8">
                        <div className={settingSectionClasses}>
                            <SettingToggle
                                label={t.home.settings.language.title}
                                value={language}
                                defaultValue={DEFAULT_SETTINGS.language}
                                options={LANGUAGE_OPTIONS}
                                onChange={handleLanguageChange}
                            />
                            <SettingToggle
                                label={t.home.settings.hoverSound.title}
                                value={hoverSound}
                                defaultValue={DEFAULT_SETTINGS.hoverSound}
                                options={onOffOptions}
                                onChange={(next) =>
                                    updateSetting("hoverSound", next)
                                }
                            />

                            <SettingToggle
                                label={t.home.settings.parallax.title}
                                value={parallax}
                                defaultValue={DEFAULT_SETTINGS.parallax}
                                options={onOffOptions}
                                onChange={(next) =>
                                    updateSetting("parallax", next)
                                }
                            />
                        </div>

                        <div className={settingSectionClasses}>
                            <SettingField
                                label={t.home.settings.username.title}
                                hint={t.home.settings.username.usernameHint(
                                    SETTING_LIMITS.username.maxLength,
                                )}
                                type="text"
                                maxLength={SETTING_LIMITS.username.maxLength}
                                autoComplete="off"
                                spellCheck={false}
                                value={username}
                                onChange={(raw) =>
                                    updateSetting("username", raw)
                                }
                            />

                            <SettingField
                                label={t.home.settings.level.title}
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
                                label={t.home.settings.lightLevel.title}
                                hint={`${SETTING_LIMITS.lightLevel.min}–${SETTING_LIMITS.lightLevel.max}`}
                                type="number"
                                inputMode="numeric"
                                min={SETTING_LIMITS.lightLevel.min}
                                max={SETTING_LIMITS.lightLevel.max}
                                step={1}
                                value={lightLevel}
                                onChange={(raw) =>
                                    updateSetting("lightLevel", raw)
                                }
                            />
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={resetSettings}
                        className="self-end text-sm tracking-wide text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white flex items-center gap-2 mt-4 pr-2"
                    >
                        <Key
                            label="R"
                            onPress={resetSettings}
                            textColor="text-black"
                        />
                        {t.home.settings.reset}
                    </button>
                </section>
            )}
        </motion.div>
    );
}
