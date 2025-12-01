"use client"

import { motion } from "framer-motion"
import { TiltCard } from "@/components/ui/TiltCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Award,
  Star,
  Trophy,
  Target,
  Leaf,
  Zap,
  TreePine,
  Globe,
  CheckCircle,
  Lock,
  Medal
} from "lucide-react"
import { ImageMaskedText } from "@/components/ui/image-masked-text"

export default function BadgesPage() {
  const earnedBadges = [
    { id: 1, name: "Eco Warrior", description: "Reduced carbon footprint by 25%", icon: Leaf, color: "bg-emerald-500", glow: "shadow-emerald-500/50", earned: true, date: "2024-01-15" },
    { id: 2, name: "Energy Saver", description: "Used 50% renewable energy for a month", icon: Zap, color: "bg-yellow-500", glow: "shadow-yellow-500/50", earned: true, date: "2024-01-10" },
    { id: 3, name: "Carbon Reducer", description: "Achieved monthly reduction goal", icon: Target, color: "bg-blue-500", glow: "shadow-blue-500/50", earned: true, date: "2024-01-05" },
    { id: 4, name: "Offset Champion", description: "Invested in 5 carbon offset projects", icon: TreePine, color: "bg-green-600", glow: "shadow-green-600/50", earned: true, date: "2023-12-20" },
  ]

  const availableBadges = [
    { id: 5, name: "Green Commuter", description: "Use public transport for 30 days", icon: Globe, color: "bg-cyan-500", earned: false, progress: 15, target: 30 },
    { id: 6, name: "Zero Waste", description: "Zero waste for 7 consecutive days", icon: Leaf, color: "bg-lime-500", earned: false, progress: 3, target: 7 },
    { id: 7, name: "Sustainability Expert", description: "Complete all sustainability challenges", icon: Trophy, color: "bg-purple-500", earned: false, progress: 8, target: 12 },
    { id: 8, name: "Climate Hero", description: "Achieve carbon negative status", icon: Star, color: "bg-rose-500", earned: false, progress: 0, target: 1 },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <ImageMaskedText
            text="Achievement Badges"
            imageSrc="/hero-bg.png"
            className="text-3xl font-bold mb-2 tracking-tighter"
          />
          <p className="text-metallic-200/60">Track your sustainability achievements and unlock new badges.</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 flex items-center gap-2 text-metallic-100">
            <Award className="w-4 h-4 text-metallic-400" />
            <span className="font-medium">{earnedBadges.length} Badges Earned</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <TiltCard className="p-6 glass-card flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
              <Medal className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">Total Badges</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-bold text-white">{earnedBadges.length}</h3>
                <span className="text-xs text-metallic-200/40">/ {earnedBadges.length + availableBadges.length}</span>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <TiltCard className="p-6 glass-card flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">This Month</p>
              <h3 className="text-2xl font-bold text-white">3 New</h3>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <TiltCard className="p-6 glass-card flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">Completion Rate</p>
              <h3 className="text-2xl font-bold text-white">50%</h3>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* Earned Badges */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Earned Badges</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {earnedBadges.map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + (index * 0.1) }}
            >
              <TiltCard className="p-6 glass-card h-full group hover:bg-white/10 transition-colors relative overflow-hidden">
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br from-white/10 to-transparent`} />

                <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                  <div className={`w-20 h-20 ${badge.color} rounded-full flex items-center justify-center shadow-lg ${badge.glow} group-hover:scale-110 transition-transform duration-300`}>
                    <badge.icon className="w-10 h-10 text-white" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg text-white">{badge.name}</h3>
                    <p className="text-sm text-metallic-200/70 mt-1">{badge.description}</p>
                  </div>

                  <div className="flex items-center justify-center px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mt-2">
                    <CheckCircle className="w-3 h-3 text-emerald-400 mr-1.5" />
                    <span className="text-xs text-emerald-400 font-medium">Earned {badge.date}</span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Available Badges */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Available Badges</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {availableBadges.map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + (index * 0.1) }}
            >
              <TiltCard className="p-6 glass-card h-full bg-white/5 border-white/5 hover:border-white/10 transition-colors">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className={`w-20 h-20 ${badge.color} rounded-full flex items-center justify-center opacity-40 grayscale group-hover:grayscale-0 transition-all duration-300`}>
                    <badge.icon className="w-10 h-10 text-white" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg text-white/80">{badge.name}</h3>
                    <p className="text-sm text-metallic-200/50 mt-1">{badge.description}</p>
                  </div>

                  <div className="w-full space-y-2 mt-2">
                    <div className="flex items-center justify-between text-xs text-metallic-200/60">
                      <span>Progress</span>
                      <span>{badge.progress}/{badge.target}</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(badge.progress / badge.target) * 100}%` }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className={`${badge.color} h-full rounded-full`}
                      />
                    </div>
                    <div className="flex items-center justify-center pt-2">
                      <Lock className="w-3 h-3 text-metallic-200/40 mr-1.5" />
                      <span className="text-xs text-metallic-200/40">Locked</span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}