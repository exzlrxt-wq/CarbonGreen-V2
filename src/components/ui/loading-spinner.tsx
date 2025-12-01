import { cn } from "@/lib/utils"
import { Leaf } from "lucide-react"

interface LoadingSpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
    size?: "sm" | "md" | "lg"
}

export function LoadingSpinner({ className, size = "md", ...props }: LoadingSpinnerProps) {
    const sizeClasses = {
        sm: "w-8 h-8",
        md: "w-12 h-12",
        lg: "w-16 h-16"
    }

    const iconSizes = {
        sm: "w-4 h-4",
        md: "w-6 h-6",
        lg: "w-8 h-8"
    }

    return (
        <div className={cn("relative flex items-center justify-center", sizeClasses[size], className)} {...props}>
            {/* Outer Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-metallic-500/20" />

            {/* Spinning Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-metallic-400 animate-spin" />

            {/* Pulsing Icon */}
            <div className="animate-pulse">
                <Leaf className={cn("text-metallic-500", iconSizes[size])} />
            </div>
        </div>
    )
}
