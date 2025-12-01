"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { ProtectedRoute } from "@/components/ProtectedRoute"
import { useEffect, useState } from "react"

import { CommandMenu } from "@/components/command-menu"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('sidebar-collapsed')
    if (saved !== null) {
      setIsCollapsed(saved === 'true')
    }

    const handleStorage = () => {
      const saved = localStorage.getItem('sidebar-collapsed')
      if (saved !== null) {
        setIsCollapsed(saved === 'true')
      }
    }

    window.addEventListener('storage', handleStorage)
    // Poll for changes (for same-tab updates)
    const interval = setInterval(handleStorage, 100)

    return () => {
      window.removeEventListener('storage', handleStorage)
      clearInterval(interval)
    }
  }, [])

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-transparent">
        <CommandMenu />
        <Sidebar />

        {/* Main content */}
        <div className={`transition-all duration-300 ${isCollapsed ? 'lg:pl-20' : 'lg:pl-64'}`}>
          <main className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
