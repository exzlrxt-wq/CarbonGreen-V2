"use client";

import { motion } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Star, TreePine, Wind, Sun, Droplets, ArrowRight, Filter } from "lucide-react";
import { ImageMaskedText } from "@/components/ui/image-masked-text";

export default function MarketplacePage() {
    const products = [
        {
            id: 1,
            name: "Amazon Rainforest Protection",
            price: "$25.00",
            unit: "/ton",
            rating: 4.8,
            icon: TreePine,
            color: "text-emerald-400",
            bg: "bg-emerald-500/10",
            border: "border-emerald-500/20",
            description: "Protect vital biodiversity and support indigenous communities in the Amazon basin."
        },
        {
            id: 2,
            name: "North Sea Wind Farm",
            price: "$18.50",
            unit: "/ton",
            rating: 4.9,
            icon: Wind,
            color: "text-sky-400",
            bg: "bg-sky-500/10",
            border: "border-sky-500/20",
            description: "Support large-scale renewable wind energy generation in the North Sea."
        },
        {
            id: 3,
            name: "Sahara Solar Project",
            price: "$22.00",
            unit: "/ton",
            rating: 4.7,
            icon: Sun,
            color: "text-amber-400",
            bg: "bg-amber-500/10",
            border: "border-amber-500/20",
            description: "Harnessing the power of the desert sun to provide clean energy to local grids."
        },
        {
            id: 4,
            name: "Pacific Ocean Cleanup",
            price: "$30.00",
            unit: "/ton",
            rating: 4.9,
            icon: Droplets,
            color: "text-blue-400",
            bg: "bg-blue-500/10",
            border: "border-blue-500/20",
            description: "Removing plastic waste from the Pacific Ocean and recycling it into sustainable products."
        },
    ];

    const portfolio = [
        { name: "Amazon Rainforest Protection", amount: "12 tons", date: "Oct 2024" },
        { name: "Sahara Solar Project", amount: "5 tons", date: "Sep 2024" },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <ImageMaskedText
                        text="Marketplace"
                        imageSrc="/hero-bg.png"
                        className="text-3xl font-bold mb-2 tracking-tighter"
                    />
                    <p className="text-metallic-200/60">Invest in verified carbon offset projects to neutralize your impact.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="border-white/10 hover:bg-white/5 text-metallic-200">
                        <Filter className="w-4 h-4 mr-2" />
                        Filter Projects
                    </Button>
                    <Button className="bg-metallic-600 hover:bg-metallic-500 text-white border-none">
                        View All Projects
                    </Button>
                </div>
            </div>

            {/* Featured Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="h-full"
                    >
                        <TiltCard className="p-5 glass-card hover:border-metallic-500/30 transition-colors group h-full flex flex-col">
                            <div className={`w-12 h-12 rounded-xl ${product.bg} ${product.border} border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                <product.icon className={`w-6 h-6 ${product.color}`} />
                            </div>

                            <div className="flex-1">
                                <h3 className="font-semibold text-white mb-2 group-hover:text-metallic-300 transition-colors">{product.name}</h3>
                                <p className="text-sm text-metallic-200/60 mb-4 line-clamp-2">{product.description}</p>
                            </div>

                            <div className="flex items-center gap-1 mb-4">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="text-sm text-metallic-200">{product.rating}</span>
                                <span className="text-xs text-metallic-200/40">(120+ reviews)</span>
                            </div>

                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                                <div>
                                    <span className="text-lg font-bold text-white">{product.price}</span>
                                    <span className="text-xs text-metallic-200/60">{product.unit}</span>
                                </div>
                                <Button size="sm" className="bg-white/5 hover:bg-white/10 text-white border border-white/10">
                                    <ShoppingCart className="w-4 h-4" />
                                </Button>
                            </div>
                        </TiltCard>
                    </motion.div>
                ))}
            </div>

            {/* Portfolio Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div
                    className="lg:col-span-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <TiltCard className="p-6 glass-card h-full">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-white">Your Impact Portfolio</h3>
                            <Button variant="ghost" className="text-metallic-300 hover:text-white p-0 h-auto font-normal">View Full History</Button>
                        </div>
                        <div className="space-y-4">
                            {portfolio.map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 rounded-full bg-metallic-500/20">
                                            <TreePine className="w-4 h-4 text-metallic-300" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-white">{item.name}</h4>
                                            <p className="text-sm text-metallic-200/60">Purchased in {item.date}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="block font-bold text-white">{item.amount}</span>
                                        <span className="text-xs text-emerald-400">Active</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </TiltCard>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <TiltCard className="p-6 glass-card h-full bg-gradient-to-br from-metallic-600 to-metallic-800 border-none">
                        <div className="h-full flex flex-col justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">Offset Your Entire Year</h3>
                                <p className="text-metallic-100/80 text-sm mb-6">Calculate and offset your total annual carbon footprint in one click.</p>
                                <div className="text-3xl font-bold text-white mb-1">12.5 tons</div>
                                <div className="text-sm text-metallic-200 mb-6">Estimated annual emissions</div>
                            </div>
                            <Button className="w-full bg-white text-metallic-900 hover:bg-metallic-100 font-semibold">
                                Offset Now <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </TiltCard>
                </motion.div>
            </div>
        </div>
    );
}
