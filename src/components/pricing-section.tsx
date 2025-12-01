"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { TiltCard } from "@/components/ui/TiltCard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Check,
  X,
  Star,
  Zap,
  Crown,
  Building,
  ArrowRight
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
      color: "text-blue-400",
      bg: "bg-blue-500/10",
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
      color: "text-amber-400",
      bg: "bg-amber-500/10",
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
      color: "text-purple-400",
      bg: "bg-purple-500/10",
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
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background Elements */}

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-metallic-900/10 rounded-full blur-[128px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="text-sm border-metallic-500/30 text-metallic-300 bg-metallic-500/5 backdrop-blur-sm">
              Pricing
            </Badge>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight"
          >
            Simple, Transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-metallic-400 to-emerald-400">Pricing</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-metallic-200/60 max-w-3xl mx-auto leading-relaxed"
          >
            Choose the plan that fits your needs. All plans include our core carbon tracking features.
          </motion.p>
        </div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center justify-center space-x-4 mb-16 relative z-10"
        >
          <span className={`text-sm font-medium transition-colors ${!isAnnual ? 'text-white' : 'text-metallic-200/60'}`}>
            Monthly
          </span>
          <Switch
            checked={isAnnual}
            onCheckedChange={setIsAnnual}
            className="data-[state=checked]:bg-metallic-600"
          />
          <span className={`text-sm font-medium transition-colors ${isAnnual ? 'text-white' : 'text-metallic-200/60'}`}>
            Annual
          </span>
          {isAnnual && (
            <Badge variant="secondary" className="text-xs bg-emerald-500/20 text-emerald-400 border-emerald-500/20 animate-pulse">
              Save up to 20%
            </Badge>
          )}
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
              className={plan.popular ? "md:-mt-8 md:mb-8" : ""}
            >
              <TiltCard
                className={`p-8 h-full glass-card relative group hover:border-metallic-500/30 transition-colors ${plan.popular ? 'border-metallic-500/50 shadow-[0_0_30px_rgba(34,197,94,0.1)]' : ''
                  }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-metallic-500 text-black hover:bg-metallic-400 border-none px-4 py-1">
                      <Crown className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className={`w-14 h-14 ${plan.bg} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <plan.icon className={`w-7 h-7 ${plan.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-metallic-200/60 text-sm mb-6">{plan.description}</p>
                  <div className="flex items-center justify-center flex-col">
                    <div className="text-4xl font-bold text-white">
                      {getPrice(plan)}
                    </div>
                    {getSavings(plan) && (
                      <div className="text-sm text-emerald-400 mt-2 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-full">
                        {getSavings(plan)}
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  className={`w-full mb-8 h-12 text-base ${plan.popular
                    ? 'bg-metallic-600 hover:bg-metallic-500 text-white border-none shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)]'
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                    } transition-all duration-300`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <div className="space-y-4">
                  <h4 className="font-semibold text-sm text-white">Features included:</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <div className="mt-0.5 w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-emerald-400" />
                        </div>
                        <span className="text-sm text-metallic-200/80">{feature}</span>
                      </li>
                    ))}
                    {plan.limitations.map((limitation, limitationIndex) => (
                      <li key={limitationIndex} className="flex items-start space-x-3 opacity-50">
                        <div className="mt-0.5 w-5 h-5 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0">
                          <X className="w-3 h-3 text-rose-400" />
                        </div>
                        <span className="text-sm text-metallic-200/60 line-through">{limitation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* FAQ or Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-20 text-center relative z-10"
        >
          <p className="text-metallic-200/60 mb-8">
            All plans include a 14-day free trial. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Badge variant="outline" className="text-sm px-4 py-2 border-white/10 text-metallic-200 bg-white/5 backdrop-blur-sm">
              <Check className="w-4 h-4 mr-2 text-emerald-400" />
              Free Trial Available
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2 border-white/10 text-metallic-200 bg-white/5 backdrop-blur-sm">
              <Check className="w-4 h-4 mr-2 text-emerald-400" />
              No Setup Fees
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2 border-white/10 text-metallic-200 bg-white/5 backdrop-blur-sm">
              <Star className="w-4 h-4 mr-2 text-yellow-400" />
              Cancel Anytime
            </Badge>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
