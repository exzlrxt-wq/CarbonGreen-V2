"use client"

import { motion } from "framer-motion"
import { TiltCard } from "@/components/ui/TiltCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  HelpCircle,
  Mail,
  MessageCircle,
  Phone,
  BookOpen,
  Search,
  Send,
  CheckCircle,
  AlertCircle,
  Clock,
  ChevronRight,
  FileText,
  Video
} from "lucide-react"
import { ImageMaskedText } from "@/components/ui/image-masked-text"

export default function SupportPage() {
  const faqItems = [
    {
      question: "How do I calculate my carbon footprint?",
      answer: "Use our carbon calculator to input your daily activities and we'll calculate your emissions automatically using verified emission factors.",
      category: "Getting Started"
    },
    {
      question: "What are carbon offsets?",
      answer: "Carbon offsets are verified projects that reduce or remove CO2 from the atmosphere to compensate for your emissions. Each offset represents 1 ton of CO2 equivalent.",
      category: "Carbon Offsets"
    },
    {
      question: "How accurate are the calculations?",
      answer: "Our calculations are based on verified emission factors from recognized environmental agencies like the EPA and DEFRA, ensuring high accuracy.",
      category: "Data & Accuracy"
    },
    {
      question: "Can I track my team's carbon footprint?",
      answer: "Yes! Create teams to collaborate with colleagues, family, or friends to track and reduce your collective carbon footprint together.",
      category: "Teams & Collaboration"
    },
    {
      question: "How do I purchase carbon offsets?",
      answer: "Visit the Marketplace to browse verified carbon offset projects. You can invest in forest conservation, renewable energy, and other environmental projects.",
      category: "Carbon Offsets"
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our payment partners.",
      category: "Billing & Payments"
    }
  ]

  const supportTickets = [
    {
      id: "TICKET-001",
      subject: "Account verification issue",
      status: "Open",
      priority: "Medium",
      created: "2024-01-15",
      lastUpdate: "2 hours ago"
    },
    {
      id: "TICKET-002",
      subject: "Carbon calculation discrepancy",
      status: "In Progress",
      priority: "High",
      created: "2024-01-14",
      lastUpdate: "1 day ago"
    },
    {
      id: "TICKET-003",
      subject: "Team invitation not working",
      status: "Resolved",
      priority: "Low",
      created: "2024-01-12",
      lastUpdate: "3 days ago"
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <ImageMaskedText
            text="Support Center"
            imageSrc="/hero-bg.png"
            className="text-3xl font-bold mb-2 tracking-tighter"
          />
          <p className="text-metallic-200/60">Get help and support for your carbon tracking journey.</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" className="border-white/10 hover:bg-white/5 text-metallic-200">
            <Search className="w-4 h-4 mr-2" />
            Search Knowledge Base
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <TiltCard className="p-6 glass-card">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                <HelpCircle className="w-6 h-6" />
              </div>
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">Open Tickets</p>
              <h3 className="text-2xl font-bold text-white mt-1">2</h3>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <TiltCard className="p-6 glass-card">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
                <Clock className="w-6 h-6" />
              </div>
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">Avg. Response</p>
              <h3 className="text-2xl font-bold text-white mt-1">2.4h</h3>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <TiltCard className="p-6 glass-card">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                <CheckCircle className="w-6 h-6" />
              </div>
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">Resolution Rate</p>
              <h3 className="text-2xl font-bold text-white mt-1">98%</h3>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <TiltCard className="p-6 glass-card">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                <MessageCircle className="w-6 h-6" />
              </div>
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">Satisfaction</p>
              <h3 className="text-2xl font-bold text-white mt-1">4.9/5</h3>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="contact" className="space-y-6">
        <TabsList className="bg-white/5 border border-white/10 p-1">
          <TabsTrigger value="contact" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">Contact Support</TabsTrigger>
          <TabsTrigger value="faq" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">FAQ</TabsTrigger>
          <TabsTrigger value="tickets" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">My Tickets</TabsTrigger>
          <TabsTrigger value="resources" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="contact" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contact Form */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <TiltCard className="p-6 glass-card h-full">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white">Send us a Message</h3>
                  <p className="text-metallic-200/60 text-sm">We'll get back to you within 24 hours.</p>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-metallic-200">Subject</label>
                    <select className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-metallic-500 transition-colors">
                      <option className="bg-metallic-900">General Question</option>
                      <option className="bg-metallic-900">Technical Issue</option>
                      <option className="bg-metallic-900">Billing Question</option>
                      <option className="bg-metallic-900">Feature Request</option>
                      <option className="bg-metallic-900">Account Issue</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-metallic-200">Priority</label>
                    <select className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-metallic-500 transition-colors">
                      <option className="bg-metallic-900">Low</option>
                      <option className="bg-metallic-900">Medium</option>
                      <option className="bg-metallic-900">High</option>
                      <option className="bg-metallic-900">Urgent</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-metallic-200">Message</label>
                    <textarea
                      rows={6}
                      className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-metallic-500 transition-colors resize-none"
                      placeholder="Describe your issue or question in detail..."
                    ></textarea>
                  </div>

                  <Button className="w-full bg-metallic-600 hover:bg-metallic-500 text-white border-none">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </TiltCard>
            </motion.div>

            {/* Contact Information */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="space-y-6">
              <TiltCard className="p-6 glass-card">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white">Other Ways to Reach Us</h3>
                  <p className="text-metallic-200/60 text-sm">Choose the method that works best for you.</p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors group">
                    <div className="w-10 h-10 bg-metallic-500/10 rounded-lg flex items-center justify-center group-hover:bg-metallic-500/20 transition-colors">
                      <Mail className="w-5 h-5 text-metallic-300 group-hover:text-metallic-200" />
                    </div>
                    <div>
                      <div className="font-medium text-white">Email Support</div>
                      <div className="text-sm text-metallic-200/60">support@carbongreen.com</div>
                      <div className="text-xs text-emerald-400 mt-0.5">Response within 2 hours</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors group">
                    <div className="w-10 h-10 bg-metallic-500/10 rounded-lg flex items-center justify-center group-hover:bg-metallic-500/20 transition-colors">
                      <MessageCircle className="w-5 h-5 text-metallic-300 group-hover:text-metallic-200" />
                    </div>
                    <div>
                      <div className="font-medium text-white">Live Chat</div>
                      <div className="text-sm text-metallic-200/60">Available 9 AM - 6 PM EST</div>
                      <div className="text-xs text-emerald-400 mt-0.5">Instant response</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors group">
                    <div className="w-10 h-10 bg-metallic-500/10 rounded-lg flex items-center justify-center group-hover:bg-metallic-500/20 transition-colors">
                      <Phone className="w-5 h-5 text-metallic-300 group-hover:text-metallic-200" />
                    </div>
                    <div>
                      <div className="font-medium text-white">Phone Support</div>
                      <div className="text-sm text-metallic-200/60">+1 (555) 123-4567</div>
                      <div className="text-xs text-metallic-200/60 mt-0.5">Mon-Fri 9 AM - 5 PM EST</div>
                    </div>
                  </div>
                </div>
              </TiltCard>

              <TiltCard className="p-6 glass-card bg-rose-500/5 border-rose-500/10">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-rose-400 mb-1">Emergency Support</h4>
                    <p className="text-sm text-rose-200/60">
                      For urgent issues affecting your account or data, contact us immediately
                      at <span className="text-white font-medium">emergency@carbongreen.com</span>
                    </p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </TabsContent>

        <TabsContent value="faq" className="space-y-6">
          <TiltCard className="p-6 glass-card">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white">Frequently Asked Questions</h3>
              <p className="text-metallic-200/60 text-sm">Find answers to common questions about CarbonGreen.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white/5 rounded-xl border border-white/5 p-5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded-full bg-metallic-500/10 text-metallic-300 text-xs border border-metallic-500/20">
                      {item.category}
                    </span>
                  </div>
                  <h4 className="font-medium text-white mb-2">{item.question}</h4>
                  <p className="text-sm text-metallic-200/60 leading-relaxed">{item.answer}</p>
                </motion.div>
              ))}
            </div>
          </TiltCard>
        </TabsContent>

        <TabsContent value="tickets" className="space-y-6">
          <TiltCard className="p-6 glass-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">My Support Tickets</h3>
              <Button size="sm" className="bg-metallic-600 hover:bg-metallic-500 text-white border-none">
                Create New Ticket
              </Button>
            </div>
            <div className="space-y-4">
              {supportTickets.map((ticket, i) => (
                <motion.div
                  key={ticket.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-metallic-500/10 rounded-lg flex items-center justify-center group-hover:bg-metallic-500/20 transition-colors">
                      <HelpCircle className="w-5 h-5 text-metallic-300" />
                    </div>
                    <div>
                      <div className="font-medium text-white">{ticket.subject}</div>
                      <div className="text-sm text-metallic-200/60 flex items-center gap-2">
                        <span className="font-mono text-xs opacity-70">{ticket.id}</span>
                        <span>•</span>
                        <span>Created {ticket.created}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${ticket.status === "Resolved" ? "bg-emerald-500/10 text-emerald-400" :
                        ticket.status === "In Progress" ? "bg-blue-500/10 text-blue-400" :
                          "bg-amber-500/10 text-amber-400"
                        }`}>
                        {ticket.status}
                      </span>
                      <div className="text-xs text-metallic-200/40 mt-1">
                        {ticket.priority} Priority
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-metallic-200 hover:text-white hover:bg-white/10">
                      View
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </TiltCard>
        </TabsContent>

        <TabsContent value="resources" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <TiltCard className="p-6 glass-card h-full flex flex-col">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">User Guide</h3>
                <p className="text-sm text-metallic-200/60 mb-6 flex-1">Complete documentation on how to use all features of the CarbonGreen platform.</p>
                <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-metallic-200">
                  <FileText className="w-4 h-4 mr-2" />
                  Read Guide
                </Button>
              </TiltCard>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <TiltCard className="p-6 glass-card h-full flex flex-col">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-4">
                  <Video className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Video Tutorials</h3>
                <p className="text-sm text-metallic-200/60 mb-6 flex-1">Step-by-step video walkthroughs for common tasks and workflows.</p>
                <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-metallic-200">
                  <Video className="w-4 h-4 mr-2" />
                  Watch Videos
                </Button>
              </TiltCard>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <TiltCard className="p-6 glass-card h-full flex flex-col">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4">
                  <HelpCircle className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">API Documentation</h3>
                <p className="text-sm text-metallic-200/60 mb-6 flex-1">Technical documentation for developers integrating with our carbon data API.</p>
                <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-metallic-200">
                  <FileText className="w-4 h-4 mr-2" />
                  View Docs
                </Button>
              </TiltCard>
            </motion.div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}