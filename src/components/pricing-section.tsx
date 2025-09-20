"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { 
  Check, 
  X, 
  Star,
  Zap,
  Crown,
  Building
} from "lucide-react"

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = [
    {
      name: "Individual",
      description: "Perfect for personal carbon tracking",
      price: { monthly: 0, annual: 0 },
      icon: Zap,
      badge: "Free",
      features: [
        "Basic carbon tracking",
        "Monthly reports",
        "Mobile app access",
        "Community support",
        "Basic analytics",
        "Up to 5 data sources"
      ],
      limitations: [
        "Limited historical data",
        "Basic offset options"
      ],
      cta: "Get Started Free",
      popular: false
    },
    {
      name: "Pro",
      description: "Advanced features for individuals",
      price: { monthly: 19, annual: 190 },
      icon: Star,
      badge: "Popular",
      features: [
        "Advanced analytics",
        "Real-time tracking",
        "Detailed reports",
        "Priority support",
        "Unlimited data sources",
        "Carbon offset marketplace",
        "Goal setting & tracking",
        "Export capabilities",
        "API access"
      ],
      limitations: [],
      cta: "Start Pro Trial",
      popular: true
    },
    {
      name: "Enterprise",
      description: "Complete solution for organizations",
      price: { monthly: 99, annual: 990 },
      icon: Building,
      badge: "Enterprise",
      features: [
        "Everything in Pro",
        "Team collaboration",
        "Custom reporting",
        "White-label options",
        "Dedicated support",
        "Custom integrations",
        "Advanced security",
        "SLA guarantee",
        "Training & onboarding"
      ],
      limitations: [],
      cta: "Contact Sales",
      popular: false
    }
  ]

  const getPrice = (plan: typeof plans[0]) => {
    const price = isAnnual ? plan.price.annual : plan.price.monthly
    if (price === 0) return "Free"
    return `$${price}${isAnnual ? "/year" : "/month"}`
  }

  const getSavings = (plan: typeof plans[0]) => {
    if (plan.price.annual === 0) return null
    const monthlyTotal = plan.price.monthly * 12
    const savings = monthlyTotal - plan.price.annual
    return `Save $${savings}/year`
  }

  return (
    <section id="pricing" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="text-sm">
            Pricing
          </Badge>
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Choose the plan that fits your needs. All plans include our core carbon tracking features.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center space-x-4 mb-12">
          <span className={`text-sm font-medium ${!isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
            Monthly
          </span>
          <Switch
            checked={isAnnual}
            onCheckedChange={setIsAnnual}
          />
          <span className={`text-sm font-medium ${isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
            Annual
          </span>
          {isAnnual && (
            <Badge variant="secondary" className="text-xs">
              Save up to 20%
            </Badge>
          )}
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative border-0 shadow-sm ${
                plan.popular 
                  ? 'ring-2 ring-primary shadow-lg scale-105' 
                  : 'hover:shadow-lg transition-shadow'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">
                    <Crown className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-8">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <plan.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription className="text-base">{plan.description}</CardDescription>
                <div className="mt-4">
                  <div className="text-4xl font-bold text-foreground">
                    {getPrice(plan)}
                  </div>
                  {getSavings(plan) && (
                    <div className="text-sm text-green-600 mt-1">
                      {getSavings(plan)}
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <Button 
                  className={`w-full mb-6 ${
                    plan.popular 
                      ? 'bg-primary hover:bg-primary/90' 
                      : 'bg-secondary hover:bg-secondary/80'
                  }`}
                  variant={plan.popular ? 'default' : 'secondary'}
                >
                  {plan.cta}
                </Button>

                <div className="space-y-4">
                  <h4 className="font-semibold text-sm text-foreground">Features included:</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                    {plan.limitations.map((limitation, limitationIndex) => (
                      <li key={limitationIndex} className="flex items-start space-x-3">
                        <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground line-through">{limitation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ or Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">
            All plans include a 14-day free trial. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Badge variant="outline" className="text-sm px-4 py-2">
              <Check className="w-4 h-4 mr-2" />
              Free Trial Available
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2">
              <X className="w-4 h-4 mr-2" />
              No Setup Fees
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2">
              <Star className="w-4 h-4 mr-2" />
              Cancel Anytime
            </Badge>
          </div>
        </div>
      </div>
    </section>
  )
}
