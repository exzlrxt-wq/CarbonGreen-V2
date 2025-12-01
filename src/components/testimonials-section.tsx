"use client"

import { motion } from "framer-motion"
import { TiltCard } from "@/components/ui/TiltCard"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Quote, ArrowRight } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Sustainability Manager",
      company: "EcoCorp",
      avatar: "/api/placeholder/40/40",
      content: "CarbonGreen has revolutionized how we track our company's environmental impact. The analytics are incredibly detailed and the offset marketplace is fantastic.",
      rating: 5,
      badge: "Enterprise"
    },
    {
      name: "Michael Chen",
      role: "Environmental Scientist",
      company: "GreenTech Solutions",
      avatar: "/api/placeholder/40/40",
      content: "The accuracy of the carbon calculations is impressive. It's helped our team make data-driven decisions about sustainability initiatives.",
      rating: 5,
      badge: "Pro"
    },
    {
      name: "Emily Rodriguez",
      role: "Individual User",
      company: "Personal",
      avatar: "/api/placeholder/40/40",
      content: "As someone passionate about the environment, this platform has made it so easy to understand and reduce my personal carbon footprint.",
      rating: 5,
      badge: "Individual"
    },
    {
      name: "David Thompson",
      role: "CEO",
      company: "Sustainable Ventures",
      avatar: "/api/placeholder/40/40",
      content: "The team collaboration features are outstanding. We've been able to coordinate sustainability efforts across multiple departments seamlessly.",
      rating: 5,
      badge: "Enterprise"
    },
    {
      name: "Lisa Wang",
      role: "Product Manager",
      company: "CleanTech Inc",
      avatar: "/api/placeholder/40/40",
      content: "The API integration was smooth and the documentation is excellent. We've integrated it into our product suite without any issues.",
      rating: 5,
      badge: "Developer"
    },
    {
      name: "James Wilson",
      role: "Environmental Consultant",
      company: "EcoAdvisors",
      avatar: "/api/placeholder/40/40",
      content: "The reporting features are comprehensive and professional. My clients are always impressed with the detailed sustainability reports.",
      rating: 5,
      badge: "Pro"
    },
  ]

  const stats = [
    { value: "4.9/5", label: "Average Rating" },
    { value: "10K+", label: "Happy Users" },
    { value: "99%", label: "Satisfaction Rate" },
    { value: "24/7", label: "Support" },
  ]

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements */}

      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-metallic-900/10 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[128px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="text-sm border-metallic-500/30 text-metallic-300 bg-metallic-500/5 backdrop-blur-sm">
              Testimonials
            </Badge>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight"
          >
            Loved by Users <span className="text-transparent bg-clip-text bg-gradient-to-r from-metallic-400 to-emerald-400">Worldwide</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-metallic-200/60 max-w-3xl mx-auto leading-relaxed"
          >
            See what our users have to say about their experience with CarbonGreen
          </motion.p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 relative z-10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
              className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
            >
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-sm text-metallic-200/60">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
            >
              <TiltCard className="p-6 h-full glass-card group hover:border-metallic-500/30 transition-colors">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <div className="flex items-start space-x-3 mb-6">
                  <Quote className="w-5 h-5 text-metallic-400 flex-shrink-0 mt-1" />
                  <p className="text-metallic-200/80 italic leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </div>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/10">
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10 border border-white/10">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback className="bg-metallic-900 text-metallic-200">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-sm text-white">{testimonial.name}</div>
                      <div className="text-xs text-metallic-200/60">
                        {testimonial.role} at {testimonial.company}
                      </div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs bg-white/5 text-metallic-200 border-white/10">
                    {testimonial.badge}
                  </Badge>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-20 relative z-10"
        >
          <p className="text-metallic-200/60 mb-8 text-lg">
            Join thousands of satisfied users making a difference
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-metallic-600 hover:bg-metallic-500 text-white border-none h-12 px-8 text-base shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] transition-all duration-300">
              <Star className="w-5 h-5 mr-2" />
              Start Your Journey
            </Button>
            <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 text-white h-12 px-8 text-base backdrop-blur-sm">
              <Quote className="w-5 h-5 mr-2" />
              Read More Reviews
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
