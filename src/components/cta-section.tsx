"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { TiltCard } from "@/components/ui/TiltCard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Play,
  Download,
  Star,
  Users,
  Zap
} from "lucide-react"

export function CTASection() {
  const ctaData = [
    {
      title: "Start Your Free Trial",
      description: "Get started with CarbonGreen today and begin tracking your carbon footprint immediately.",
      buttonText: "Get Started Free",
      buttonHref: "/dashboard",
      icon: Zap,
      variant: "default" as const
    },
    {
      title: "Watch Demo",
      description: "See CarbonGreen in action with our comprehensive product demonstration.",
      buttonText: "Watch Demo",
      buttonHref: "#demo",
      icon: Play,
      variant: "outline" as const
    },
    {
      title: "Download App",
      description: "Take CarbonGreen with you wherever you go with our mobile application.",
      buttonText: "Download Now",
      buttonHref: "#download",
      icon: Download,
      variant: "secondary" as const
    }
  ]

  const stats = [
    { value: "50K+", label: "Active Users", icon: Users },
    { value: "4.9/5", label: "User Rating", icon: Star },
    { value: "2.5M+", label: "Tons Tracked", icon: Zap },
  ]

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-black to-metallic-950 -z-20" />
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-emerald-900/10 rounded-full blur-[128px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA */}
        <div className="text-center space-y-8 mb-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="secondary" className="text-sm bg-emerald-500/20 text-emerald-400 border-emerald-500/20 animate-pulse">
              Ready to Get Started?
            </Badge>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight"
          >
            Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-metallic-400 to-emerald-400">Sustainability Revolution</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-metallic-200/60 max-w-3xl mx-auto leading-relaxed"
          >
            Start your journey towards a more sustainable future today. Track, analyze, and reduce
            your carbon footprint with the most comprehensive platform available.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto py-8"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="w-12 h-12 bg-metallic-500/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-metallic-400" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-metallic-200/60">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Main CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" asChild className="bg-metallic-600 hover:bg-metallic-500 text-white border-none h-14 px-8 text-lg shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] transition-all duration-300">
              <Link href="/dashboard">
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 text-white h-14 px-8 text-lg backdrop-blur-sm" asChild>
              <Link href="#contact">
                Contact Sales
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Additional CTAs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {ctaData.map((cta, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 + (index * 0.1) }}
            >
              <TiltCard className="p-8 h-full glass-card group hover:border-metallic-500/30 transition-colors text-center">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <cta.icon className="w-7 h-7 text-metallic-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-metallic-300 transition-colors">{cta.title}</h3>
                <p className="text-metallic-200/60 text-sm mb-8 leading-relaxed">{cta.description}</p>
                <Button
                  variant={cta.variant === 'default' ? 'default' : 'outline'}
                  className={`w-full h-12 ${cta.variant === 'default'
                      ? 'bg-metallic-600 hover:bg-metallic-500 text-white border-none'
                      : 'border-white/10 hover:bg-white/5 text-white'
                    }`}
                  asChild
                >
                  <Link href={cta.buttonHref}>
                    {cta.buttonText}
                  </Link>
                </Button>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-20 pt-10 border-t border-white/10 relative z-10"
        >
          <p className="text-center text-sm text-metallic-200/40 mb-8 uppercase tracking-wider">
            Trusted by leading organizations worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Placeholder for company logos - using simple shapes for now */}
            <div className="h-8 w-32 bg-white/20 rounded flex items-center justify-center text-xs text-black font-bold">COMPANY</div>
            <div className="h-8 w-32 bg-white/20 rounded flex items-center justify-center text-xs text-black font-bold">PARTNER</div>
            <div className="h-8 w-32 bg-white/20 rounded flex items-center justify-center text-xs text-black font-bold">CLIENT</div>
            <div className="h-8 w-32 bg-white/20 rounded flex items-center justify-center text-xs text-black font-bold">STARTUP</div>
            <div className="h-8 w-32 bg-white/20 rounded flex items-center justify-center text-xs text-black font-bold">ENTERPRISE</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
