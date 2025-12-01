"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { AlertCircle, RefreshCcw } from "lucide-react"

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error)
    }, [error])

    return (
        <div className="flex h-screen w-full flex-col items-center justify-center bg-background p-4 text-center">
            <div className="flex flex-col items-center gap-6 max-w-md">
                <div className="p-4 rounded-full bg-red-500/10 text-red-500">
                    <AlertCircle className="w-12 h-12" />
                </div>

                <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-white">Something went wrong!</h2>
                    <p className="text-metallic-200/60">
                        We encountered an unexpected error. Our team has been notified.
                    </p>
                    {error.digest && (
                        <p className="text-xs text-metallic-200/40 font-mono bg-black/20 p-2 rounded">
                            Error ID: {error.digest}
                        </p>
                    )}
                </div>

                <div className="flex gap-4">
                    <Button
                        onClick={() => window.location.href = '/'}
                        variant="ghost"
                        className="text-metallic-300 hover:text-white"
                    >
                        Go Home
                    </Button>
                    <Button
                        onClick={() => reset()}
                        className="bg-metallic-600 hover:bg-metallic-500 text-white"
                    >
                        <RefreshCcw className="w-4 h-4 mr-2" />
                        Try Again
                    </Button>
                </div>
            </div>
        </div>
    )
}
