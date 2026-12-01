import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

const HOVER_SELECTOR =
    "a, button, input, select, textarea, label, summary, [role='button'], [data-cursor-hover]";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

const ARC_RADIUS = 38;
const ARC_SPAN = 70;

const pointAt = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    const x = 50 + ARC_RADIUS * Math.cos(rad);
    const y = 50 + ARC_RADIUS * Math.sin(rad);
    return `${x.toFixed(2)} ${y.toFixed(2)}`;
};

const arcPath = (centerDeg: number) =>
    `M ${pointAt(centerDeg - ARC_SPAN / 2)} A ${ARC_RADIUS} ${ARC_RADIUS} 0 0 1 ${pointAt(centerDeg + ARC_SPAN / 2)}`;

const ARCS = [0, 90, 180, 270].map(arcPath);

const subscribeToPointer = (onChange: () => void) => {
    const query = window.matchMedia(FINE_POINTER_QUERY);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
};
const getPointerSnapshot = () => window.matchMedia(FINE_POINTER_QUERY).matches;
const getServerSnapshot = () => false;

export default function DestinyCursor() {
    const hasFinePointer = useSyncExternalStore(
        subscribeToPointer,
        getPointerSnapshot,
        getServerSnapshot,
    );
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        if (!hasFinePointer) return;

        const cursor = document.querySelector("#destiny-cursor");

        const handleMouseMove = (event: MouseEvent) => {
            if (!(cursor instanceof HTMLElement)) return;

            cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
        };

        const handleMouseOver = (event: MouseEvent) => {
            const target = event.target;
            setIsHovering(
                target instanceof Element &&
                    target.closest(HOVER_SELECTOR) !== null,
            );
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, [hasFinePointer]);

    if (!hasFinePointer) return null;

    return (
        <div
            id="destiny-cursor"
            className="pointer-events-none fixed left-0 top-0 z-50 size-13 rounded-full backdrop-brightness-70 bg-cyan-400/10 shadow-[0_0_10px_4px_#ffffffcc,0_0_30px_12px_#ffffff55]"
        >
            <AnimatePresence>
                {isHovering && (
                    <motion.svg
                        key="arcs"
                        viewBox="0 0 100 100"
                        className="absolute inset-0 size-full text-white/95"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
                        animate={{ opacity: 1, scale: 1, rotate: 360 }}
                        exit={{
                            opacity: 0,
                            scale: 0.6,
                            transition: { duration: 0.2 },
                        }}
                        transition={{
                            opacity: { duration: 0.3 },
                            scale: { duration: 0.3 },
                            rotate: {
                                repeat: Infinity,
                                ease: "linear",
                                duration: 8,
                            },
                        }}
                    >
                        {ARCS.map((d) => (
                            <path key={d} d={d} />
                        ))}
                    </motion.svg>
                )}
            </AnimatePresence>
        </div>
    );
}
