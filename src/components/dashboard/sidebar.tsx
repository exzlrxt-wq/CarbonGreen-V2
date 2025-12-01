"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { motion, AnimatePresence } from "framer-motion"
import { NotificationCenter } from "@/components/notification-center"

import {
  BarChart3,
  Home,
  Leaf,
  Settings,
  CreditCard,
  Users,
  TreePine,
  FileText,
  HelpCircle,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Search
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Carbon Footprint", href: "/dashboard/footprint", icon: Leaf },
  { name: "Offset Projects", href: "/dashboard/marketplace", icon: TreePine },
  { name: "Reports", href: "/dashboard/reports", icon: FileText },
  { name: "Teams", href: "/dashboard/teams", icon: Users },
  { name: "Badges", href: "/dashboard/badges", icon: Leaf },
]

const bottomNavigation = [
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
  { name: "Billing", href: "/dashboard/billing", icon: CreditCard },
  { name: "Support", href: "/dashboard/support", icon: HelpCircle },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const [isCollapsed, setIsCollapsed] = React.useState(false)

  // Load collapsed state from localStorage on mount
  React.useEffect(() => {
    const saved = localStorage.getItem('sidebar-collapsed')
    if (saved !== null) {
      setIsCollapsed(saved === 'true')
    }
  }, [])

  // Save collapsed state to localStorage
  const toggleCollapse = () => {
    const newState = !isCollapsed
    setIsCollapsed(newState)
    localStorage.setItem('sidebar-collapsed', String(newState))
  }

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{
          width: isCollapsed ? 80 : 256,
          x: isMobileMenuOpen ? 0 : (typeof window !== 'undefined' && window.innerWidth < 1024 ? -256 : 0)
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "fixed inset-y-0 left-0 z-40 glass-panel border-r border-white/5 lg:translate-x-0",
          className
        )}
        style={{
          // Ensure mobile menu works correctly with framer-motion
          transform: undefined
        }}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Logo */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 h-[90px]">
            <Link href="/" className={cn(
              "flex items-center group hover:opacity-90 transition-opacity overflow-hidden",
              isCollapsed ? "justify-center w-full" : "justify-start flex-1"
            )}>
              {isCollapsed ? (
                <div className="w-12 h-12 bg-metallic-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-metallic-500 transition-colors duration-300">
                  <Leaf className="w-7 h-7 text-white" />
                </div>
              ) : (
                <div className="relative w-56 h-20 transition-all duration-300 group-hover:scale-105">
                  <Image
                    src="/logonew.png"
                    alt="CarbonGreen"
                    fill
                    className="object-contain object-left"
                    priority
                    unoptimized
                  />
                </div>
              )}
            </Link>

            {/* Desktop collapse button */}
            {!isCollapsed && (
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleCollapse}
                className="hidden lg:flex h-8 w-8 hover:bg-white/10 flex-shrink-0 ml-2"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto overflow-x-hidden">
            {/* Search Button */}
            <button
              onClick={() => document.dispatchEvent(new Event('openCommandMenu'))}
              className={cn(
                "w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap text-white/70 hover:bg-white/5 hover:text-white border border-white/5 bg-white/5 mb-4",
                isCollapsed ? "justify-center px-2" : ""
              )}
              title={isCollapsed ? "Search (Cmd+K)" : undefined}
            >
              <Search className={cn("h-5 w-5 flex-shrink-0", !isCollapsed && "mr-3")} />
              {!isCollapsed && (
                <div className="flex flex-1 items-center justify-between">
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    Search
                  </motion.span>
                  <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                    <span className="text-xs">⌘</span>K
                  </kbd>
                </div>
              )}
            </button>
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap",
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white",
                    isCollapsed ? "justify-center px-2" : ""
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                  title={isCollapsed ? item.name : undefined}
                >
                  <item.icon className={cn("h-5 w-5 flex-shrink-0", !isCollapsed && "mr-3")} />
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {item.name}
                    </motion.span>
                  )}
                </Link>
              )
            })}
          </nav>

          <Separator className="mx-4 bg-white/5 w-auto" />

          {/* Bottom Navigation */}
          <nav className="px-3 py-4 space-y-2">
            {bottomNavigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap",
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white",
                    isCollapsed ? "justify-center px-2" : ""
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                  title={isCollapsed ? item.name : undefined}
                >
                  <item.icon className={cn("h-5 w-5 flex-shrink-0", !isCollapsed && "mr-3")} />
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {item.name}
                    </motion.span>
                  )}
                </Link>
              )
            })}
          </nav>

          <Separator className="mx-4 bg-white/5 w-auto" />

          {/* User Profile */}
          <div className="p-4">
            <div className={cn(
              "flex items-center",
              isCollapsed ? "justify-center flex-col space-y-2" : "space-x-3"
            )}>
              <Avatar className="flex-shrink-0">
                <AvatarImage src="/placeholder-avatar.jpg" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              {!isCollapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="flex-1 min-w-0 lg:block hidden overflow-hidden"
                >
                  <p className="text-sm font-medium text-white truncate">
                    John Doe
                  </p>
                  <p className="text-xs text-white/70 truncate">
                    john@example.com
                  </p>
                </motion.div>
              )}

              <div className={cn(
                "flex items-center",
                isCollapsed ? "justify-center" : "space-x-2"
              )}>
                <NotificationCenter />
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10">
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Collapsed Expand Button - Positioned Absolute Outside */}
        {isCollapsed && (
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleCollapse}
            className="hidden lg:flex h-8 w-8 hover:bg-white/10 absolute -right-4 top-6 z-50 bg-neutral-900 border border-white/10 rounded-full shadow-md w-8 h-8 items-center justify-center"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </motion.div>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}
