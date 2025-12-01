"use client";

import { ReactNode } from "react";

interface TextGlowProps {
    children: ReactNode;
    glowColor?: string;
    glowIntensity?: number;
}

export function TextGlow({
    children,
    glowColor = "rgba(16, 185, 129, 0.8)",
    glowIntensity = 1.5
}: TextGlowProps) {
    return (
        <span
            style={{
                textShadow: `0 0 ${10 * glowIntensity}px ${glowColor}, 0 0 ${20 * glowIntensity}px ${glowColor}`,
            }}
        >
            {children}
        </span>
    );
}
