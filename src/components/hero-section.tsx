"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { 
  ArrowRight, 
  Zap, 
  TrendingDown, 
  Users, 
  Award,
  BarChart3,
  Play
} from "lucide-react"

// Counter Animation Component
function CounterAnimation({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById(`counter-${end}`)
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [end])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOutQuart * end))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, end, duration])

  return (
    <span id={`counter-${end}`} className="animate-count-up">
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const stats = [
    { value: 2.5, label: "Tons CO₂ Tracked", icon: BarChart3, suffix: "M+" },
    { value: 50, label: "Active Users", icon: Users, suffix: "K+" },
    { value: 95, label: "Accuracy Rate", icon: Award, suffix: "%" },
    { value: 12, label: "Avg. Reduction", icon: TrendingDown, suffix: "%" },
  ]

  return (
    <section className="relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 animate-float"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/5 rounded-full animate-float delay-300"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-secondary/10 rounded-full animate-float delay-500"></div>
      <div className="absolute bottom-40 left-1/4 w-12 h-12 bg-primary/10 rounded-full animate-float delay-700"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center space-y-8">
          {/* Badge with Animation */}
          <div className={`transform transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Badge variant="secondary" className="text-sm px-4 py-2 hover:scale-105 transition-transform duration-300 group">
              <Zap className="w-4 h-4 mr-2 group-hover:animate-pulse" />
              Sustainable Future Starts Here
            </Badge>
          </div>

          {/* Main Heading with Staggered Animation */}
          <div className="space-y-8">
            <div className={`transform transition-all duration-1200 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h1 className="text-4xl font-bold text-foreground sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-center">
                <div className="mb-4">
                  <span className="text-primary bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent animate-pulse-slow inline-block hover:scale-105 transition-transform duration-500">
                    𝑻𝒓𝒂𝒄𝒌 𝒀𝒐𝒖𝒓
                  </span>
                </div>
                <div className="relative">
                  <span className="text-foreground bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text text-transparent animate-fade-in-up inline-block">
                    Carbon
                  </span>
                  <span className="text-secondary bg-gradient-to-r from-secondary via-secondary/90 to-secondary/70 bg-clip-text text-transparent animate-fade-in-up inline-block ml-2">
                    Footprint
                  </span>
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 rounded-full animate-pulse-slow"></div>
                </div>
              </h1>
            </div>
            <div className={`transform transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground sm:text-xl leading-relaxed">
                Advanced carbon management platform with real-time analytics, offset solutions, 
                and sustainability insights to help you make a positive environmental impact.
              </p>
            </div>
          </div>
          
          {/* CTA Buttons with Enhanced Hover Effects */}
          <div className={`flex flex-col sm:flex-row gap-6 justify-center transform transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Button 
              size="lg" 
              asChild 
              className="text-lg px-10 py-6 h-auto group hover:scale-105 transition-all duration-500 hover:shadow-xl hover:shadow-primary/25 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
            >
              <Link href="/dashboard">
                <span className="relative z-10">Get Started Free</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-md"></div>
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              asChild 
              className="text-lg px-10 py-6 h-auto group hover:scale-105 transition-all duration-500 hover:shadow-xl hover:shadow-secondary/25 border-2 hover:border-secondary/50"
            >
              <Link href="#demo">
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500" />
                <span className="relative z-10">Watch Demo</span>
                <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-md"></div>
              </Link>
            </Button>
          </div>

          {/* Stats Grid with Staggered Animation */}
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 transform transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {stats.map((stat, index) => (
              <Card 
                key={index} 
                className="text-center border-0 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300 group cursor-pointer"
                style={{ animationDelay: `${1000 + index * 100}ms` }}
              >
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors duration-300">
                    <stat.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-2xl font-bold text-primary mb-1 group-hover:scale-110 transition-transform duration-300">
                    <CounterAnimation 
                      end={stat.value} 
                      duration={2000 + index * 200}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Trust Indicators with Animation */}
          <div className={`mt-16 pt-8 border-t transform transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-sm text-muted-foreground mb-6">
              Trusted by leading organizations worldwide
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {/* Animated Placeholder Logos */}
              {[...Array(5)].map((_, index) => (
                <div 
                  key={index}
                  className="h-8 w-24 bg-muted rounded hover:bg-primary/10 transition-colors duration-300 animate-pulse-slow"
                  style={{ animationDelay: `${1200 + index * 200}ms` }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
