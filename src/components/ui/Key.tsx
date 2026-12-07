import { useEffect, useRef, useState } from "react";

type KeyProps = {
    label: string;
    onPress: () => void;
    disabled?: boolean;
    delay?: number;
    textColor?: string;
};

const PRESS_FEEDBACK_MS = 120;

export default function Key({
    label,
    onPress,
    disabled = false,
    delay = 500,
    textColor = "text-[#929D9D]/90",
}: KeyProps) {
    const lastKeyPress = useRef(0);
    const pressTimeout = useRef<number | undefined>(undefined);
    const [active, setActive] = useState(false);

    const getKey = (key: string) =>
        key === "Escape" ? "esc" : key.toLowerCase();

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (
                event.target instanceof HTMLElement &&
                (event.target.isContentEditable ||
                    ["INPUT", "TEXTAREA"].includes(event.target.tagName))
            ) {
                return;
            }

            if (getKey(event.key) !== label.toLowerCase()) return;

            setActive(true);

            const now = Date.now();

            if (disabled || now - lastKeyPress.current < delay) return;

            lastKeyPress.current = now;
            pressTimeout.current = window.setTimeout(
                onPress,
                PRESS_FEEDBACK_MS,
            );
        };

        const handleKeyUp = (event: KeyboardEvent) => {
            if (getKey(event.key) === label.toLowerCase()) {
                setActive(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
        };
    }, [label, onPress, disabled, delay]);

    useEffect(() => {
        return () => window.clearTimeout(pressTimeout.current);
    }, []);

    return (
        <kbd
            className={`hidden md:flex bg-white/80 ${textColor} font-body w-fit px-2.5 h-7 items-center font-medium justify-center rounded-sm text-sm shadow-[0_3px_0_#999] inset-shadow-[0_1px_2px_#00000040] transition-all ${
                active
                    ? "translate-y-0.5 shadow-[0_1px_0_#999] inset-shadow-[0_2px_12px_#00000020] bg-white/90"
                    : ""
            }`}
        >
            {label.toUpperCase()}
        </kbd>
    );
}
