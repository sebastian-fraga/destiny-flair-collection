import { useState, type ComponentProps } from "react";
import { settingInputClasses } from "../../utils/homeClasses";

interface FieldProps extends Omit<
    ComponentProps<"input">,
    "value" | "onChange"
> {
    label: string;
    hint: string;
    value: string | number;
    onChange: (raw: string) => void;
}

export default function SettingField({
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
                className={settingInputClasses}
            />
        </label>
    );
}
