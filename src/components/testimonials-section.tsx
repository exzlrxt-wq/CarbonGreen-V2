"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"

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
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="text-sm">
            Testimonials
          </Badge>
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Loved by Users Worldwide
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            See what our users have to say about their experience with CarbonGreen
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <div className="flex items-start space-x-3 mb-4">
                  <Quote className="w-5 h-5 text-primary/60 flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground italic">
                    "{testimonial.content}"
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-sm">{testimonial.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {testimonial.role} at {testimonial.company}
                      </div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {testimonial.badge}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Join thousands of satisfied users making a difference
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Badge variant="outline" className="text-sm px-4 py-2">
              <Star className="w-4 h-4 mr-2" />
              Start Your Journey
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2">
              <Quote className="w-4 h-4 mr-2" />
              Read More Reviews
            </Badge>
          </div>
        </div>
      </div>
    </section>
  )
}
