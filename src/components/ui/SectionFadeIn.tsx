import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const SCREEN_FADE = 0.3;
const BG_DELAY = 0.5;
const BG_FADE = 0.9;

interface Props {
    onComplete: () => void;
}

export default function SectionFadeIn({ onComplete }: Props) {
    const [done, setDone] = useState(false);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        if (reduceMotion) {
            onComplete();
        }
    }, [reduceMotion, onComplete]);

    if (done || reduceMotion) return null;

    return (
        <>
            <motion.div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-50 bg-black/80"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: SCREEN_FADE, ease: "easeOut" }}
            />

            <motion.div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 bg-black"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{
                    delay: BG_DELAY,
                    duration: BG_FADE,
                    ease: "easeInOut",
                }}
                onAnimationComplete={() => {
                    setDone(true);
                    onComplete();
                }}
            />
        </>
    );
}
