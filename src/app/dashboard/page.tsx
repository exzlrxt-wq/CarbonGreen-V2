"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { TiltCard } from "@/components/ui/TiltCard"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import {
    TrendingUp,
    TrendingDown,
    Leaf,
    TreePine,
    Zap,
    Car,
    Home,
    Utensils,
    BarChart3,
    Target,
    Award,
    Calendar,
    ArrowUpRight,
    ArrowDownRight
} from "lucide-react"
import Link from "next/link"
import { ImageMaskedText } from "@/components/ui/image-masked-text"

let hasDashboardLoaded = false

function DashboardSkeleton() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-2">
                    <Skeleton className="h-10 w-48" />
                    <Skeleton className="h-4 w-64" />
                </div>
                <Skeleton className="h-8 w-40 rounded-full" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="p-6 rounded-xl bg-white/5 border border-white/10 h-40 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <Skeleton className="h-12 w-12 rounded-xl" />
                            <Skeleton className="h-6 w-16 rounded-full" />
                        </div>
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-8 w-32" />
                        </div>
                    </div>
                ))}
            </div>
            <div className="space-y-6">
                <Skeleton className="h-10 w-64 rounded-lg" />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Skeleton className="h-[400px] rounded-xl" />
                    <Skeleton className="h-[400px] rounded-xl" />
                </div>
            </div>
        </div>
    )
}

export default function Dashboard() {
    const [isLoading, setIsLoading] = useState(!hasDashboardLoaded)

    useEffect(() => {
        if (!hasDashboardLoaded) {
            const timer = setTimeout(() => {
                setIsLoading(false)
                hasDashboardLoaded = true
            }, 2000)
            return () => clearTimeout(timer)
        }
    }, [])

    if (isLoading) {
        return <DashboardSkeleton />
    }

    const currentFootprint = 12.4
    const targetFootprint = 8.0
    const progress = ((currentFootprint - targetFootprint) / currentFootprint) * 100

    const monthlyData = [
        { month: "Jan", value: 15.2 },
        { month: "Feb", value: 14.8 },
        { month: "Mar", value: 13.9 },
        { month: "Apr", value: 13.1 },
        { month: "May", value: 12.7 },
        { month: "Jun", value: 12.4 },
    ]

    const categoryData = [
        { category: "Transportation", value: 5.6, percentage: 45, color: "bg-blue-500" },
        { category: "Energy", value: 3.7, percentage: 30, color: "bg-amber-500" },
        { category: "Food", value: 1.9, percentage: 15, color: "bg-emerald-500" },
        { category: "Other", value: 1.2, percentage: 10, color: "bg-purple-500" },
    ]

    const recentActivities = [
        { action: "Added flight data", time: "2 hours ago", impact: "+2.1 tons CO₂" },
        { action: "Completed carbon offset", time: "1 day ago", impact: "-1.5 tons CO₂" },
        { action: "Updated energy usage", time: "2 days ago", impact: "+0.3 tons CO₂" },
        { action: "Added vehicle data", time: "3 days ago", impact: "+1.2 tons CO₂" },
    ]

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <ImageMaskedText
                        text="Dashboard"
                        imageSrc="/hero-bg.png"
                        className="text-3xl font-bold mb-2 tracking-tighter"
                    />
                    <p className="text-metallic-200/60">Track your carbon footprint and sustainability progress.</p>
                </div>
                <div className="flex items-center space-x-2">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-metallic-200">
                        <Calendar className="w-4 h-4 text-metallic-400" />
                        Last updated: Today
                    </div>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <TiltCard className="p-6 glass-card">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                                <Leaf className="w-6 h-6" />
                            </div>
                            <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
                                <ArrowDownRight className="w-3 h-3" />
                                8.2%
                            </div>
                        </div>
                        <div>
                            <p className="text-sm text-metallic-200/60">Current Footprint</p>
                            <h3 className="text-2xl font-bold text-white mt-1">{currentFootprint} tons</h3>
                            <p className="text-xs text-metallic-200/40 mt-1">vs last month</p>
                        </div>
                    </TiltCard>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <TiltCard className="p-6 glass-card">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                                <Target className="w-6 h-6" />
                            </div>
                        </div>
                        <div>
                            <p className="text-sm text-metallic-200/60">Target Progress</p>
                            <div className="flex items-end gap-2 mt-1">
                                <h3 className="text-2xl font-bold text-white">{Math.round(progress)}%</h3>
                                <span className="text-xs text-metallic-200/40 mb-1">{(currentFootprint - targetFootprint).toFixed(1)} tons to go</span>
                            </div>
                            <div className="h-1.5 bg-white/5 rounded-full mt-3 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    className="h-full bg-blue-500"
                                />
                            </div>
                        </div>
                    </TiltCard>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <TiltCard className="p-6 glass-card">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
                                <TreePine className="w-6 h-6" />
                            </div>
                            <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
                                <ArrowUpRight className="w-3 h-3" />
                                15.3%
                            </div>
                        </div>
                        <div>
                            <p className="text-sm text-metallic-200/60">Carbon Offset</p>
                            <h3 className="text-2xl font-bold text-white mt-1">3.2 tons</h3>
                            <p className="text-xs text-metallic-200/40 mt-1">vs last month</p>
                        </div>
                    </TiltCard>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <TiltCard className="p-6 glass-card">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                                <BarChart3 className="w-6 h-6" />
                            </div>
                            <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
                                <ArrowDownRight className="w-3 h-3" />
                                12.1%
                            </div>
                        </div>
                        <div>
                            <p className="text-sm text-metallic-200/60">Net Impact</p>
                            <h3 className="text-2xl font-bold text-white mt-1">9.2 tons</h3>
                            <p className="text-xs text-metallic-200/40 mt-1">vs last month</p>
                        </div>
                    </TiltCard>
                </motion.div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="bg-white/5 border border-white/10 p-1">
                    <TabsTrigger value="overview" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">Overview</TabsTrigger>
                    <TabsTrigger value="analytics" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">Analytics</TabsTrigger>
                    <TabsTrigger value="activities" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">Activities</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Footprint Breakdown */}
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                            <TiltCard className="p-6 glass-card h-full">
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold text-white">Footprint Breakdown</h3>
                                    <p className="text-metallic-200/60 text-sm">Your carbon emissions by category</p>
                                </div>
                                <div className="space-y-5">
                                    {categoryData.map((item, i) => (
                                        <div key={item.category} className="space-y-2">
                                            <div className="flex items-center justify-between text-sm">
                                                <div className="flex items-center space-x-2">
                                                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                                                    <span className="text-white">{item.category}</span>
                                                </div>
                                                <span className="font-medium text-metallic-200">{item.value} tons ({item.percentage}%)</span>
                                            </div>
                                            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${item.percentage}%` }}
                                                    transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                                                    className={`h-full ${item.color}`}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </TiltCard>
                        </motion.div>

                        {/* Monthly Trend */}
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                            <TiltCard className="p-6 glass-card h-full">
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold text-white">Monthly Trend</h3>
                                    <p className="text-metallic-200/60 text-sm">Your carbon footprint over the last 6 months</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <div className="text-3xl font-bold text-white">{currentFootprint} <span className="text-lg font-normal text-metallic-200/60">tons</span></div>
                                        <div className="text-sm text-emerald-400 flex items-center bg-emerald-500/10 px-2 py-1 rounded-full">
                                            <TrendingDown className="w-4 h-4 mr-1" />
                                            -8.2%
                                        </div>
                                    </div>
                                    <div className="text-xs text-metallic-200/40">Tons CO₂ equivalent</div>
                                    <div className="h-48 mt-6 flex items-end justify-between gap-2">
                                        {monthlyData.map((item, index) => (
                                            <div key={item.month} className="flex flex-col items-center space-y-2 flex-1 group">
                                                <motion.div
                                                    initial={{ height: 0 }}
                                                    animate={{ height: `${(item.value / 16) * 100}%` }}
                                                    transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                                                    className="w-full max-w-[40px] bg-metallic-600/50 rounded-t-sm group-hover:bg-metallic-500 transition-colors relative"
                                                >
                                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                                        {item.value} tons
                                                    </div>
                                                </motion.div>
                                                <span className="text-xs text-metallic-200/60">{item.month}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </TiltCard>
                        </motion.div>
                    </div>

                    {/* Quick Actions */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                        <TiltCard className="p-6 glass-card">
                            <div className="mb-6">
                                <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
                                <p className="text-metallic-200/60 text-sm">Common tasks to manage your carbon footprint</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <Link href="/dashboard/footprint">
                                    <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center gap-3 border-white/10 hover:bg-white/5 hover:border-metallic-500/50 hover:text-metallic-300 transition-all group">
                                        <div className="p-2 rounded-full bg-white/5 group-hover:bg-metallic-500/20 transition-colors">
                                            <Car className="w-6 h-6" />
                                        </div>
                                        <span className="text-sm font-medium">Add Trip</span>
                                    </Button>
                                </Link>
                                <Link href="/dashboard/footprint">
                                    <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center gap-3 border-white/10 hover:bg-white/5 hover:border-metallic-500/50 hover:text-metallic-300 transition-all group">
                                        <div className="p-2 rounded-full bg-white/5 group-hover:bg-metallic-500/20 transition-colors">
                                            <Home className="w-6 h-6" />
                                        </div>
                                        <span className="text-sm font-medium">Energy Usage</span>
                                    </Button>
                                </Link>
                                <Link href="/dashboard/footprint">
                                    <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center gap-3 border-white/10 hover:bg-white/5 hover:border-metallic-500/50 hover:text-metallic-300 transition-all group">
                                        <div className="p-2 rounded-full bg-white/5 group-hover:bg-metallic-500/20 transition-colors">
                                            <Utensils className="w-6 h-6" />
                                        </div>
                                        <span className="text-sm font-medium">Food Log</span>
                                    </Button>
                                </Link>
                                <Link href="/dashboard/marketplace">
                                    <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center gap-3 border-white/10 hover:bg-white/5 hover:border-metallic-500/50 hover:text-metallic-300 transition-all group">
                                        <div className="p-2 rounded-full bg-white/5 group-hover:bg-metallic-500/20 transition-colors">
                                            <TreePine className="w-6 h-6" />
                                        </div>
                                        <span className="text-sm font-medium">Buy Offsets</span>
                                    </Button>
                                </Link>
                            </div>
                        </TiltCard>
                    </motion.div>
                </TabsContent>

                <TabsContent value="analytics" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                            <TiltCard className="p-6 glass-card h-full">
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold text-white">Detailed Analytics</h3>
                                    <p className="text-metallic-200/60 text-sm">Comprehensive view of your carbon footprint data</p>
                                </div>
                                <div className="space-y-8">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2 p-4 rounded-xl bg-white/5 border border-white/5">
                                            <div className="text-sm font-medium text-metallic-200">This Month</div>
                                            <div className="text-2xl font-bold text-white">{currentFootprint} tons</div>
                                            <div className="text-xs text-emerald-400 flex items-center">
                                                <TrendingDown className="w-3 h-3 mr-1" />
                                                -8.2% vs last month
                                            </div>
                                        </div>
                                        <div className="space-y-2 p-4 rounded-xl bg-white/5 border border-white/5">
                                            <div className="text-sm font-medium text-metallic-200">This Year</div>
                                            <div className="text-2xl font-bold text-white">89.3 tons</div>
                                            <div className="text-xs text-emerald-400 flex items-center">
                                                <TrendingDown className="w-3 h-3 mr-1" />
                                                -12.5% vs last year
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h4 className="font-medium text-white">Emission Sources</h4>
                                        {categoryData.map((item) => (
                                            <div key={item.category} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                                                <div className="flex items-center space-x-3">
                                                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                                                    <span className="text-sm text-metallic-200">{item.category}</span>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-sm font-medium text-white">{item.value} tons</div>
                                                    <div className="text-xs text-metallic-200/60">{item.percentage}%</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </TiltCard>
                        </div>

                        <div>
                            <TiltCard className="p-6 glass-card h-full">
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold text-white">Goals & Targets</h3>
                                    <p className="text-metallic-200/60 text-sm">Your sustainability objectives</p>
                                </div>
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-metallic-200">Monthly Target</span>
                                            <span className="text-white font-medium">8.0 tons</span>
                                        </div>
                                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${progress}%` }}
                                                transition={{ duration: 1, delay: 0.5 }}
                                                className="h-full bg-metallic-500"
                                            />
                                        </div>
                                        <div className="text-xs text-metallic-200/40">
                                            {Math.abs(targetFootprint - currentFootprint).toFixed(1)} tons remaining
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-metallic-200">Yearly Target</span>
                                            <span className="text-white font-medium">100 tons</span>
                                        </div>
                                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: "75%" }}
                                                transition={{ duration: 1, delay: 0.7 }}
                                                className="h-full bg-metallic-500"
                                            />
                                        </div>
                                        <div className="text-xs text-metallic-200/40">
                                            25 tons remaining
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-white/10 space-y-4">
                                        <h4 className="font-medium text-sm text-white">Achievements</h4>
                                        <div className="space-y-3">
                                            <div className="flex items-center space-x-3 text-sm p-2 rounded-lg bg-white/5 border border-white/5">
                                                <Award className="w-5 h-5 text-yellow-500" />
                                                <span className="text-metallic-200">Eco Warrior</span>
                                            </div>
                                            <div className="flex items-center space-x-3 text-sm p-2 rounded-lg bg-white/5 border border-white/5">
                                                <Award className="w-5 h-5 text-emerald-500" />
                                                <span className="text-metallic-200">Carbon Reducer</span>
                                            </div>
                                            <div className="flex items-center space-x-3 text-sm p-2 rounded-lg bg-white/5 border border-white/5">
                                                <Award className="w-5 h-5 text-blue-500" />
                                                <span className="text-metallic-200">Offset Champion</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </TiltCard>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="activities" className="space-y-6">
                    <TiltCard className="p-6 glass-card">
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-white">Recent Activities</h3>
                            <p className="text-metallic-200/60 text-sm">Your latest carbon footprint activities and updates</p>
                        </div>
                        <div className="space-y-4">
                            {recentActivities.map((activity, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
                                >
                                    <div className="flex items-center space-x-4">
                                        <div className="w-2 h-2 bg-metallic-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                                        <div>
                                            <div className="font-medium text-white">{activity.action}</div>
                                            <div className="text-sm text-metallic-200/60">{activity.time}</div>
                                        </div>
                                    </div>
                                    <Badge variant="outline" className={`${activity.impact.startsWith('+')
                                        ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                        }`}>
                                        {activity.impact}
                                    </Badge>
                                </motion.div>
                            ))}
                        </div>
                    </TiltCard>
                </TabsContent>
            </Tabs>
        </div>
    );
}
