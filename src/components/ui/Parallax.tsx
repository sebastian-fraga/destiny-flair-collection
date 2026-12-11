import { motion, useMotionValue, useSpring } from "framer-motion";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { useCanHover, useIsMobile } from "../../hooks/useMediaQuery.ts";
import { useSetting } from "../../hooks/useSettings.ts";

interface Props {
    strength?: number;
    className?: string;
    children: ReactNode;
}

const SPRING = {
    stiffness: 60,
    damping: 13.86,
    mass: 0.8,
};

export default function Parallax({
    strength = 40,
    className,
    children,
}: Props) {
    const canHover = useCanHover();
    const isMobile = useIsMobile();
    const enabled = useSetting("parallax");

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const smoothX = useSpring(x, SPRING);
    const smoothY = useSpring(y, SPRING);

    useEffect(() => {
        if (!canHover || !enabled) return;

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );
        if (reduceMotion.matches) return;

        const handleMouseMove = (event: MouseEvent) => {
            const normalizedX = (event.clientX / window.innerWidth - 0.5) * 2;
            const normalizedY = (event.clientY / window.innerHeight - 0.5) * 2;

            x.set(-normalizedX * strength);
            y.set(-normalizedY * strength);
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);

            x.set(0);
            y.set(0);
        };
    }, [canHover, enabled, strength, x, y]);

    return (
        <motion.div
            style={isMobile ? undefined : { x: smoothX, y: smoothY }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
