"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play, Zap } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { ImageMaskedText } from "@/components/ui/image-masked-text"

export function HeroSection() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  // Smooth mouse parallax - simplified
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e
    const { innerWidth, innerHeight } = window
    const x = (clientX / innerWidth - 0.5) * 10
    const y = (clientY / innerHeight - 0.5) * 10
    setMousePosition({ x, y })
  }

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      onMouseMove={handleMouseMove}
    >


      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Badge - Reverted */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center"
          >
            <Badge variant="secondary" className="bg-white/5 hover:bg-white/10 text-emerald-400 border-emerald-500/20 px-4 py-1.5 text-sm backdrop-blur-md transition-colors cursor-pointer group">
              <Zap className="w-4 h-4 mr-2 group-hover:text-emerald-300 transition-colors" />
              Sustainable Future Starts Here
            </Badge>
          </motion.div>

          {/* Headline */}
          <div className="font-outfit relative z-20">
            {!isLoading && isAuthenticated && user ? (
              <>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="block text-white mb-2 text-4xl md:text-5xl font-bold tracking-tight"
                >
                  Welcome Back,
                </motion.span>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  className="block"
                >
                  <ImageMaskedText
                    text={user.name}
                    imageSrc="/hero-bg.png"
                    className="text-6xl md:text-8xl font-bold tracking-tighter"
                  />
                </motion.div>
              </>
            ) : (
              <>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="block text-white mb-2 text-4xl md:text-5xl font-bold tracking-tight"
                >
                  Track Your
                </motion.span>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  className="block"
                >
                  <ImageMaskedText
                    text="Carbon Footprint"
                    imageSrc="/hero-bg.png"
                    className="text-6xl md:text-8xl font-bold tracking-tighter"
                  />
                </motion.div>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-metallic-200/60 max-w-2xl mx-auto leading-relaxed">
            The most advanced platform for individuals and businesses to track, analyze, and reduce their environmental impact with precision.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {!isLoading && !isAuthenticated && (
              <>
                <Button size="lg" className="h-14 px-8 text-lg bg-emerald-600 hover:bg-emerald-500 text-white border-0 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all duration-300" asChild>
                  <Link href="/signup">
                    Start Free Trial
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/10 hover:bg-white/5 text-white backdrop-blur-sm" asChild>
                  <Link href="#demo">
                    <Play className="mr-2 w-5 h-5" />
                    Watch Demo
                  </Link>
                </Button>
              </>
            )}
            {!isLoading && isAuthenticated && (
              <Button size="lg" className="h-14 px-8 text-lg bg-emerald-600 hover:bg-emerald-500 text-white border-0 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all duration-300" asChild>
                <Link href="/dashboard">
                  Go to Dashboard
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            )}
          </div>

          {/* Trust Indicators */}
          <div className="pt-12 opacity-60">
            <p className="text-sm text-gray-400 mb-6 uppercase tracking-wider">Trusted by sustainability leaders</p>
            <div className="flex flex-wrap justify-center gap-8 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Placeholders for logos */}
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-8 w-24 bg-white/10 rounded animate-pulse" />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
