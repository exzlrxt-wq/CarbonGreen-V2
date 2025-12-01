import { LoadingSpinner } from "@/components/ui/loading-spinner"

export default function Loading() {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-background">
            <div className="flex flex-col items-center gap-4">
                <LoadingSpinner size="lg" />
                <p className="text-metallic-200/60 animate-pulse text-sm font-medium">Loading CarbonGreen...</p>
            </div>
        </div>
    )
}
