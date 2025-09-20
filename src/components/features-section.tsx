"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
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
  Cloud
} from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      description: "Advanced analytics dashboard with detailed insights into your carbon footprint trends and patterns.",
      badge: "Popular"
    },
    {
      icon: TreePine,
      title: "Carbon Offsets",
      description: "Invest in verified carbon offset projects to neutralize your emissions and support sustainability.",
      badge: "New"
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Track your environmental impact across different regions and compare with global benchmarks.",
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description: "Monitor your sustainability goals with detailed progress tracking and achievement badges.",
    },
    {
      icon: Shield,
      title: "Verified Data",
      description: "All carbon calculations are based on verified scientific data and industry standards.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Collaborate with your team to achieve collective sustainability goals and share insights.",
    },
    {
      icon: Zap,
      title: "Smart Automation",
      description: "Automated data collection and analysis to streamline your carbon tracking process.",
    },
    {
      icon: Target,
      title: "Goal Setting",
      description: "Set and track personalized sustainability goals with actionable recommendations.",
    },
    {
      icon: Award,
      title: "Achievement System",
      description: "Earn badges and recognition for your sustainability efforts and milestones.",
    },
    {
      icon: Smartphone,
      title: "Mobile App",
      description: "Track your carbon footprint on the go with our intuitive mobile application.",
    },
    {
      icon: Cloud,
      title: "Cloud Sync",
      description: "Seamlessly sync your data across all devices with secure cloud storage.",
    },
    {
      icon: Globe,
      title: "API Integration",
      description: "Integrate with your existing tools and systems through our comprehensive API.",
    },
  ]

  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="text-sm">
            Features
          </Badge>
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Everything You Need to Go Green
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive tools and features to help you track, analyze, and reduce your carbon footprint 
            while building a more sustainable future.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 shadow-sm">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  {feature.badge && (
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Ready to explore all features?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Badge variant="outline" className="text-sm px-4 py-2">
              <Zap className="w-4 h-4 mr-2" />
              Start Free Trial
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Demo
            </Badge>
          </div>
        </div>
      </div>
    </section>
  )
}
