"use client";

interface ImageMaskedTextProps {
    text: string;
    imageSrc?: string;
    gradient?: string;
    className?: string;
    textClassName?: string;
}

export function ImageMaskedText({
    text,
    imageSrc,
    gradient,
    className = "",
    textClassName = ""
}: ImageMaskedTextProps) {
    const backgroundStyle = imageSrc
        ? { backgroundImage: `url(${imageSrc})` }
        : { backgroundImage: gradient || "linear-gradient(135deg, #a5d6a7 0%, #ffffff 50%, #a5d6a7 100%)" };

    return (
        <span
            className={`relative inline-block font-bold ${className}`}
            style={{
                ...backgroundStyle,
                backgroundSize: "200% 200%",
                backgroundPosition: "center",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
                WebkitTextFillColor: "transparent",
                display: "inline-block",
                paddingRight: "0.2em",
                paddingBottom: "0.1em",
            } as React.CSSProperties}
        >
            {text}
        </span>
    );
}
