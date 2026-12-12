import { AnimatePresence, motion } from "framer-motion";
import { useId } from "react";
import { useTranslation } from "../../i18n/index.ts";
import { settingInputClasses } from "../../utils/homeClasses";

type Option<T> = { value: T; text: string };

type SettingToggleProps<T extends boolean | string> = {
    label: string;
    value: T;
    defaultValue: T;
    options: Option<T>[];
    onChange: (value: T) => void;
};

export default function SettingToggle<T extends boolean | string>({
    label,
    value,
    defaultValue,
    options,
    onChange,
}: SettingToggleProps<T>) {
    const labelId = useId();
    const { t } = useTranslation();

    const ordered = [...options].sort(
        (a, b) =>
            Number(b.value === defaultValue) - Number(a.value === defaultValue),
    );

    return (
        <div
            role="radiogroup"
            aria-labelledby={labelId}
            className="flex flex-col gap-1.5"
        >
            <span
                id={labelId}
                className="text-sm uppercase tracking-wide text-white/90"
            >
                {label}
            </span>

            {ordered.map((option) => {
                const selected = value === option.value;

                return (
                    <button
                        key={String(option.value)}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => onChange(option.value)}
                        className={`${settingInputClasses} relative cursor-pointer overflow-hidden text-left ${
                            selected ? "" : "text-white/90 font-light"
                        }`}
                    >
                        <AnimatePresence>
                            {selected && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    exit={{ scale: 0 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 500,
                                        damping: 25,
                                    }}
                                    style={{
                                        transformOrigin: "top left",
                                        clipPath:
                                            "polygon(0 0, 100% 0, 0 100%)",
                                    }}
                                    className="absolute left-0 top-0 size-5 bg-(--selected-option)"
                                />
                            )}
                        </AnimatePresence>

                        {option.text}

                        {option.value === defaultValue && (
                            <span className="ml-1.25">
                                ({t.home.settings.defaultTag})
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}
