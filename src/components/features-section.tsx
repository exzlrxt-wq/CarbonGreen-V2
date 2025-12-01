"use client"

import { motion } from "framer-motion"
import { TiltCard } from "@/components/ui/TiltCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  TreePine,
  Globe,
  TrendingUp,
  Shield,
  Users,
  Zap,
  Target,
  Award,
  Smartphone,
  Cloud,
  ArrowRight
} from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      description: "Advanced analytics dashboard with detailed insights into your carbon footprint trends and patterns.",
      badge: "Popular",
      color: "text-blue-400",
      bg: "bg-blue-500/10"
    },
    {
      icon: TreePine,
      title: "Carbon Offsets",
      description: "Invest in verified carbon offset projects to neutralize your emissions and support sustainability.",
      badge: "New",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10"
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Track your environmental impact across different regions and compare with global benchmarks.",
      color: "text-purple-400",
      bg: "bg-purple-500/10"
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description: "Monitor your sustainability goals with detailed progress tracking and achievement badges.",
      color: "text-amber-400",
      bg: "bg-amber-500/10"
    },
    {
      icon: Shield,
      title: "Verified Data",
      description: "All carbon calculations are based on verified scientific data and industry standards.",
      color: "text-cyan-400",
      bg: "bg-cyan-500/10"
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Collaborate with your team to achieve collective sustainability goals and share insights.",
      color: "text-rose-400",
      bg: "bg-rose-500/10"
    },
    {
      icon: Zap,
      title: "Smart Automation",
      description: "Automated data collection and analysis to streamline your carbon tracking process.",
      color: "text-yellow-400",
      bg: "bg-yellow-500/10"
    },
    {
      icon: Target,
      title: "Goal Setting",
      description: "Set and track personalized sustainability goals with actionable recommendations.",
      color: "text-indigo-400",
      bg: "bg-indigo-500/10"
    },
    {
      icon: Award,
      title: "Achievement System",
      description: "Earn badges and recognition for your sustainability efforts and milestones.",
      color: "text-orange-400",
      bg: "bg-orange-500/10"
    }
  ]

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background Elements */}

      <div className="absolute top-0 left-1/4 w-96 h-96 bg-metallic-900/20 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-900/20 rounded-full blur-[128px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="text-sm border-metallic-500/30 text-metallic-300 bg-metallic-500/5 backdrop-blur-sm">
              Features
            </Badge>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight"
          >
            Everything You Need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-metallic-400 to-emerald-400">Go Green</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-metallic-200/60 max-w-3xl mx-auto leading-relaxed"
          >
            Comprehensive tools and features to help you track, analyze, and reduce your carbon footprint
            while building a more sustainable future.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <TiltCard className="p-8 h-full glass-card group hover:border-metallic-500/30 transition-colors">
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`w-7 h-7 ${feature.color}`} />
                  </div>
                  {feature.badge && (
                    <Badge variant="secondary" className="bg-white/10 text-white border-white/10 backdrop-blur-sm">
                      {feature.badge}
                    </Badge>
                  )}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-metallic-300 transition-colors">{feature.title}</h3>
                <p className="text-metallic-200/60 leading-relaxed">
                  {feature.description}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-20"
        >
          <p className="text-metallic-200 mb-8 text-lg">
            Ready to explore all features?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-metallic-600 hover:bg-metallic-500 text-white border-none h-12 px-8 text-base shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] transition-all duration-300">
              <Zap className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 text-white h-12 px-8 text-base backdrop-blur-sm">
              <BarChart3 className="w-5 h-5 mr-2" />
              View Demo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
