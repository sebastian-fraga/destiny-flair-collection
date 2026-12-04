import { useState, type ComponentProps } from "react";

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
                className="w-full rounded-sm border border-white/20 bg-white/5 px-3 py-2 text-base tracking-normal text-white transition-colors hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            />
        </label>
    );
}
