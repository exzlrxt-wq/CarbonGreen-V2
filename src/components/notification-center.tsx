"use client"

import * as React from "react"
import { Bell, Check, Info, AlertTriangle, X } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

interface Notification {
    id: string
    title: string
    description: string
    time: string
    read: boolean
    type: "info" | "warning" | "success" | "error"
}

const initialNotifications: Notification[] = [
    {
        id: "1",
        title: "Carbon Offset Successful",
        description: "Your purchase of 5 tons of carbon credits has been verified.",
        time: "2 min ago",
        read: false,
        type: "success",
    },
    {
        id: "2",
        title: "New Badge Earned",
        description: "You've earned the 'Eco Warrior' badge for consistent tracking.",
        time: "1 hour ago",
        read: false,
        type: "info",
    },
    {
        id: "3",
        title: "High Emissions Alert",
        description: "Your transportation emissions are 15% higher than last month.",
        time: "5 hours ago",
        read: true,
        type: "warning",
    },
    {
        id: "4",
        title: "System Update",
        description: "The platform will undergo maintenance tonight at 2 AM.",
        time: "1 day ago",
        read: true,
        type: "info",
    },
]

export function NotificationCenter() {
    const [notifications, setNotifications] = React.useState<Notification[]>(initialNotifications)
    const [open, setOpen] = React.useState(false)

    const unreadCount = notifications.filter((n) => !n.read).length

    const markAsRead = (id: string) => {
        setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, read: true } : n))
        )
    }

    const markAllAsRead = () => {
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    }

    const removeNotification = (id: string) => {
        setNotifications((prev) => prev.filter((n) => n.id !== id))
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative h-8 w-8 hover:bg-white/10">
                    <Bell className="h-4 w-4 text-white/70" />
                    {unreadCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-black" />
                    )}
                    <span className="sr-only">Notifications</span>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0 bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl" align="end">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                    <h4 className="font-semibold text-white">Notifications</h4>
                    {unreadCount > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-auto px-2 text-xs text-emerald-400 hover:text-emerald-300 hover:bg-emerald-400/10"
                            onClick={markAllAsRead}
                        >
                            Mark all read
                        </Button>
                    )}
                </div>
                <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                    {notifications.length === 0 ? (
                        <div className="p-8 text-center text-white/50">
                            <Bell className="h-8 w-8 mx-auto mb-3 opacity-20" />
                            <p className="text-sm">No notifications</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-white/5">
                            {notifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={cn(
                                        "relative flex gap-3 p-4 transition-colors hover:bg-white/5",
                                        !notification.read && "bg-white/[0.02]"
                                    )}
                                >
                                    <div className="mt-1 shrink-0">
                                        {notification.type === "success" && <div className="h-2 w-2 rounded-full bg-emerald-500" />}
                                        {notification.type === "warning" && <div className="h-2 w-2 rounded-full bg-amber-500" />}
                                        {notification.type === "info" && <div className="h-2 w-2 rounded-full bg-blue-500" />}
                                        {notification.type === "error" && <div className="h-2 w-2 rounded-full bg-red-500" />}
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <p className={cn("text-sm font-medium leading-none text-white", notification.read && "text-white/70")}>
                                            {notification.title}
                                        </p>
                                        <p className="text-xs text-white/50 line-clamp-2">
                                            {notification.description}
                                        </p>
                                        <p className="text-[10px] text-white/30 pt-1">
                                            {notification.time}
                                        </p>
                                    </div>
                                    {!notification.read && (
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-6 w-6 shrink-0 text-white/30 hover:text-white hover:bg-white/10"
                                            onClick={() => markAsRead(notification.id)}
                                        >
                                            <Check className="h-3 w-3" />
                                            <span className="sr-only">Mark as read</span>
                                        </Button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </PopoverContent>
        </Popover>
    )
}
