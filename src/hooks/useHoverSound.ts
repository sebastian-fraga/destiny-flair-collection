import { useCallback } from "react";
import { useSetting } from "./useSettings";

const audio = new Audio("/assets/audio/hover.mp3");
audio.volume = 0.01;

export function useHoverSound() {
    const enabled = useSetting("hoverSound");

    const playHoverSound = useCallback(() => {
        if (!enabled) return;

        audio.currentTime = 0;
        void audio.play().catch(() => {});
    }, [enabled]);

    return playHoverSound;
}
