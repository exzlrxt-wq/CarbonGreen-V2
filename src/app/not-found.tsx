import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileQuestion, ArrowLeft } from "lucide-react"

export default function NotFound() {
    return (
        <div className="flex h-screen w-full flex-col items-center justify-center bg-background p-4 text-center">
            <div className="flex flex-col items-center gap-6 max-w-md">
                <div className="p-4 rounded-full bg-metallic-500/10 text-metallic-400">
                    <FileQuestion className="w-12 h-12" />
                </div>

                <div className="space-y-2">
                    <h1 className="text-4xl font-bold text-white">404</h1>
                    <h2 className="text-xl font-semibold text-white">Page Not Found</h2>
                    <p className="text-metallic-200/60">
                        The page you are looking for doesn't exist or has been moved.
                    </p>
                </div>

                <Button asChild className="bg-metallic-600 hover:bg-metallic-500 text-white">
                    <Link href="/dashboard">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Dashboard
                    </Link>
                </Button>
            </div>
        </div>
    )
}
