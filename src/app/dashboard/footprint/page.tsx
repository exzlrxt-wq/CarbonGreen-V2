"use client";

import { motion } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import { Button } from "@/components/ui/button";
import { Car, Plane, Home, ShoppingBag, Plus, ArrowUpRight, Leaf, Zap, History } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { ImageMaskedText } from "@/components/ui/image-masked-text";

export default function FootprintPage() {
    const categories = [
        { name: "Transportation", icon: Car, value: "4.2 t", percent: 35, color: "bg-rose-500", trend: "+2.4%" },
        { name: "Energy", icon: Home, value: "3.8 t", percent: 30, color: "bg-orange-500", trend: "-1.2%" },
        { name: "Travel", icon: Plane, value: "2.5 t", percent: 20, color: "bg-yellow-500", trend: "+0.5%" },
        { name: "Consumption", icon: ShoppingBag, value: "2.0 t", percent: 15, color: "bg-lime-500", trend: "-5.0%" },
    ];

    const recentActivity = [
        { id: 1, title: "Flight to London", category: "Travel", date: "Today, 10:23 AM", impact: "+0.8t", icon: Plane },
        { id: 2, title: "Electric Bill", category: "Energy", date: "Yesterday, 4:15 PM", impact: "+0.2t", icon: Zap },
        { id: 3, title: "Grocery Shopping", category: "Consumption", date: "Nov 28, 2024", impact: "+0.05t", icon: ShoppingBag },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <ImageMaskedText
                        text="Carbon Footprint"
                        imageSrc="/hero-bg.png"
                        className="text-3xl font-bold mb-2 tracking-tighter"
                    />
                    <p className="text-metallic-200/60">Track and manage your carbon emissions by category.</p>
                </div>
                <Button className="bg-metallic-600 hover:bg-metallic-500 text-white border-none">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Entry
                </Button>
            </div>

            {/* Main Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((category, index) => (
                    <motion.div
                        key={category.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <TiltCard className="p-6 glass-card hover:border-metallic-500/30 transition-colors h-full">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 rounded-xl bg-white/5">
                                    <category.icon className="w-6 h-6 text-metallic-300" />
                                </div>
                                <span className={`text-xs font-medium px-2 py-1 rounded-full ${category.trend.startsWith('+') ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'
                                    }`}>
                                    {category.trend}
                                </span>
                            </div>

                            <div className="mb-4">
                                <h3 className="font-semibold text-white text-lg">{category.name}</h3>
                                <p className="text-2xl font-bold text-metallic-200 mt-1">{category.value}</p>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between text-xs text-metallic-200/60">
                                    <span>Contribution</span>
                                    <span>{category.percent}%</span>
                                </div>
                                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${category.percent}%` }}
                                        transition={{ duration: 1, delay: index * 0.2 }}
                                        className={`h-full ${category.color}`}
                                    />
                                </div>
                            </div>
                        </TiltCard>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity Section */}
                <motion.div
                    className="lg:col-span-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <TiltCard className="p-6 glass-card h-full">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2">
                                <History className="w-5 h-5 text-metallic-400" />
                                <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
                            </div>
                            <Button variant="ghost" size="sm" className="text-metallic-300 hover:text-white">View All</Button>
                        </div>
                        <div className="space-y-4">
                            {recentActivity.length > 0 ? (
                                recentActivity.map((activity) => (
                                    <div key={activity.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 rounded-lg bg-metallic-500/10 text-metallic-300">
                                                <activity.icon className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-medium text-white">{activity.title}</h4>
                                                <p className="text-sm text-metallic-200/60">{activity.date}</p>
                                            </div>
                                        </div>
                                        <span className="font-mono text-rose-400 font-medium">{activity.impact}</span>
                                    </div>
                                ))
                            ) : (
                                <EmptyState
                                    icon={History}
                                    title="No recent activity"
                                    description="Your carbon footprint activities will appear here."
                                    action={{ label: "Log Activity", onClick: () => { } }}
                                />
                            )}
                        </div>
                    </TiltCard>
                </motion.div>

                {/* Reduction Tips Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <TiltCard className="p-6 glass-card h-full bg-gradient-to-b from-metallic-900/50 to-metallic-900/20">
                        <div className="flex items-center gap-2 mb-6">
                            <Leaf className="w-5 h-5 text-emerald-400" />
                            <h3 className="text-lg font-semibold text-white">Reduction Tips</h3>
                        </div>
                        <div className="space-y-6">
                            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                                <h4 className="font-medium text-emerald-300 mb-2">Switch to LED</h4>
                                <p className="text-sm text-emerald-200/70">Replacing all bulbs with LEDs could save you 0.2t of CO2 annually.</p>
                            </div>
                            <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                                <h4 className="font-medium text-blue-300 mb-2">Public Transport</h4>
                                <p className="text-sm text-blue-200/70">Taking the bus twice a week instead of driving saves ~0.5t CO2/year.</p>
                            </div>
                            <Button className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/10">
                                View All Tips
                                <ArrowUpRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </TiltCard>
                </motion.div>
            </div>
        </div>
    );
}
