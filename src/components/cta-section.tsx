"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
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
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA */}
        <div className="text-center space-y-8 mb-16">
          <Badge variant="secondary" className="text-sm">
            Ready to Get Started?
          </Badge>
          
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            Join the Sustainability Revolution
          </h2>
          
          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            Start your journey towards a more sustainable future today. Track, analyze, and reduce 
            your carbon footprint with the most comprehensive platform available.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary-foreground/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Main CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6 h-auto">
              <Link href="/dashboard">
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 py-6 h-auto" asChild>
              <Link href="#contact">
                Contact Sales
              </Link>
            </Button>
          </div>
        </div>

        {/* Additional CTAs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ctaData.map((cta, index) => (
            <Card key={index} className="bg-primary-foreground/5 border-primary-foreground/20">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-primary-foreground/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <cta.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{cta.title}</h3>
                <p className="text-sm opacity-80 mb-6">{cta.description}</p>
                <Button 
                  variant={cta.variant} 
                  className="w-full"
                  asChild
                >
                  <Link href={cta.buttonHref}>
                    {cta.buttonText}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/20">
          <p className="text-center text-sm opacity-80 mb-6">
            Trusted by leading organizations worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {/* Placeholder for company logos */}
            <div className="h-8 w-24 bg-primary-foreground/20 rounded"></div>
            <div className="h-8 w-24 bg-primary-foreground/20 rounded"></div>
            <div className="h-8 w-24 bg-primary-foreground/20 rounded"></div>
            <div className="h-8 w-24 bg-primary-foreground/20 rounded"></div>
            <div className="h-8 w-24 bg-primary-foreground/20 rounded"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
