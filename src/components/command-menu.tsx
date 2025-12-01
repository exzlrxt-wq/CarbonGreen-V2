"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Command } from "cmdk"
import { Search, FileText, Settings, User, CreditCard, BarChart3, Home, Leaf, Users, Award, HelpCircle, ShoppingBag } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

export function CommandMenu() {
    const router = useRouter()
    const [open, setOpen] = React.useState(false)

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen((open) => !open)
            }
        }

        const openCommandMenu = () => setOpen(true)
        document.addEventListener("openCommandMenu", openCommandMenu)

        document.addEventListener("keydown", down)
        return () => {
            document.removeEventListener("keydown", down)
            document.removeEventListener("openCommandMenu", openCommandMenu)
        }
    }, [])

    const runCommand = React.useCallback((command: () => unknown) => {
        setOpen(false)
        command()
    }, [])

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="p-0 overflow-hidden bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl max-w-2xl [&>button]:hidden">
                <DialogTitle className="sr-only">Command Menu</DialogTitle>
                <Command className="bg-transparent [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-metallic-200/50 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
                    <div className="flex items-center border-b border-white/10 px-3" cmdk-input-wrapper="">
                        <Search className="mr-2 h-4 w-4 shrink-0 opacity-50 text-white" />
                        <Command.Input
                            placeholder="Type a command or search..."
                            className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-metallic-200/50 text-white disabled:cursor-not-allowed disabled:opacity-50"
                        />
                    </div>
                    <Command.List className="max-h-[300px] overflow-y-auto overflow-x-hidden py-2">
                        <Command.Empty className="py-6 text-center text-sm text-metallic-200/50">No results found.</Command.Empty>

                        <Command.Group heading="Navigation">
                            <Command.Item
                                value="dashboard"
                                onSelect={() => runCommand(() => router.push("/dashboard"))}
                                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-white/10 aria-selected:text-white text-metallic-200 data-[disabled]:opacity-50"
                            >
                                <Home className="mr-2 h-4 w-4" />
                                <span>Dashboard</span>
                            </Command.Item>
                            <Command.Item
                                value="analytics"
                                onSelect={() => runCommand(() => router.push("/dashboard/analytics"))}
                                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-white/10 aria-selected:text-white text-metallic-200 data-[disabled]:opacity-50"
                            >
                                <BarChart3 className="mr-2 h-4 w-4" />
                                <span>Analytics</span>
                            </Command.Item>
                            <Command.Item
                                value="footprint"
                                onSelect={() => runCommand(() => router.push("/dashboard/footprint"))}
                                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-white/10 aria-selected:text-white text-metallic-200 data-[disabled]:opacity-50"
                            >
                                <Leaf className="mr-2 h-4 w-4" />
                                <span>Carbon Footprint</span>
                            </Command.Item>
                            <Command.Item
                                value="marketplace"
                                onSelect={() => runCommand(() => router.push("/dashboard/marketplace"))}
                                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-white/10 aria-selected:text-white text-metallic-200 data-[disabled]:opacity-50"
                            >
                                <ShoppingBag className="mr-2 h-4 w-4" />
                                <span>Marketplace</span>
                            </Command.Item>
                            <Command.Item
                                value="reports"
                                onSelect={() => runCommand(() => router.push("/dashboard/reports"))}
                                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-white/10 aria-selected:text-white text-metallic-200 data-[disabled]:opacity-50"
                            >
                                <FileText className="mr-2 h-4 w-4" />
                                <span>Reports</span>
                            </Command.Item>
                            <Command.Item
                                value="teams"
                                onSelect={() => runCommand(() => router.push("/dashboard/teams"))}
                                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-white/10 aria-selected:text-white text-metallic-200 data-[disabled]:opacity-50"
                            >
                                <Users className="mr-2 h-4 w-4" />
                                <span>Teams</span>
                            </Command.Item>
                            <Command.Item
                                value="badges"
                                onSelect={() => runCommand(() => router.push("/dashboard/badges"))}
                                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-white/10 aria-selected:text-white text-metallic-200 data-[disabled]:opacity-50"
                            >
                                <Award className="mr-2 h-4 w-4" />
                                <span>Badges</span>
                            </Command.Item>
                        </Command.Group>

                        <Command.Group heading="Settings">
                            <Command.Item
                                value="profile"
                                onSelect={() => runCommand(() => router.push("/dashboard/settings"))}
                                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-white/10 aria-selected:text-white text-metallic-200 data-[disabled]:opacity-50"
                            >
                                <User className="mr-2 h-4 w-4" />
                                <span>Profile</span>
                            </Command.Item>
                            <Command.Item
                                value="billing"
                                onSelect={() => runCommand(() => router.push("/dashboard/billing"))}
                                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-white/10 aria-selected:text-white text-metallic-200 data-[disabled]:opacity-50"
                            >
                                <CreditCard className="mr-2 h-4 w-4" />
                                <span>Billing</span>
                            </Command.Item>
                            <Command.Item
                                value="settings"
                                onSelect={() => runCommand(() => router.push("/dashboard/settings"))}
                                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-white/10 aria-selected:text-white text-metallic-200 data-[disabled]:opacity-50"
                            >
                                <Settings className="mr-2 h-4 w-4" />
                                <span>Settings</span>
                            </Command.Item>
                            <Command.Item
                                value="support"
                                onSelect={() => runCommand(() => router.push("/dashboard/support"))}
                                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-white/10 aria-selected:text-white text-metallic-200 data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                            >
                                <HelpCircle className="mr-2 h-4 w-4" />
                                <span>Support</span>
                            </Command.Item>
                        </Command.Group>
                    </Command.List>
                </Command>
            </DialogContent>
        </Dialog>
    )
}
