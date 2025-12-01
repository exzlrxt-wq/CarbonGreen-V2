"use client"

import { motion } from "framer-motion"
import { TiltCard } from "@/components/ui/TiltCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  CreditCard,
  Download,
  Plus,
  CheckCircle,
  AlertCircle,
  Calendar,
  DollarSign,
  Receipt,
  Settings,
  ShieldCheck,
  Zap
} from "lucide-react"
import { ImageMaskedText } from "@/components/ui/image-masked-text"

export default function Billing() {
  const currentPlan = {
    name: "Pro Plan",
    price: "$29.99",
    period: "per month",
    features: ["Unlimited tracking", "Advanced analytics", "Priority support", "API access"],
    status: "active"
  }

  const invoices = [
    { id: "INV-001", date: "2024-01-15", amount: "$29.99", status: "paid" },
    { id: "INV-002", date: "2023-12-15", amount: "$29.99", status: "paid" },
    { id: "INV-003", date: "2023-11-15", amount: "$29.99", status: "paid" },
    { id: "INV-004", date: "2023-10-15", amount: "$19.99", status: "paid" },
  ]

  const paymentMethods = [
    { type: "Visa", last4: "4242", expiry: "12/26", isDefault: true },
    { type: "Mastercard", last4: "5555", expiry: "08/25", isDefault: false },
  ]

  const carbonOffsets = [
    { project: "Forest Conservation - Amazon", amount: "$25.00", date: "2024-01-10", status: "completed" },
    { project: "Renewable Energy - Solar Farm", amount: "$50.00", date: "2024-01-05", status: "completed" },
    { project: "Ocean Cleanup Initiative", amount: "$30.00", date: "2023-12-20", status: "completed" },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <ImageMaskedText
            text="Billing & Payments"
            imageSrc="/hero-bg.png"
            className="text-3xl font-bold mb-2 tracking-tighter"
          />
          <p className="text-metallic-200/60">Manage your subscription, payments, and carbon offset investments.</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" className="border-white/10 hover:bg-white/5 text-metallic-200">
            <Download className="w-4 h-4 mr-2" />
            Download Invoice
          </Button>
          <Button className="bg-metallic-600 hover:bg-metallic-500 text-white border-none">
            <Plus className="w-4 h-4 mr-2" />
            Add Payment Method
          </Button>
        </div>
      </div>

      {/* Current Plan */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <TiltCard className="p-8 glass-card relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-medium text-emerald-400">Active Subscription</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-metallic-200">Current Plan</h3>
                <div className="text-4xl font-bold text-white mt-2">{currentPlan.name}</div>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-emerald-400">{currentPlan.price}</span>
                <span className="text-metallic-200/60">{currentPlan.period}</span>
              </div>
              <p className="text-sm text-metallic-200/60 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Next billing: February 15, 2024
              </p>
            </div>

            <div className="md:col-span-2 space-y-6">
              <div>
                <h4 className="font-medium text-white mb-4 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  Plan Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentPlan.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3 text-sm text-metallic-100 bg-white/5 p-3 rounded-lg border border-white/5">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
                <Button variant="outline" className="border-white/10 hover:bg-white/5 text-metallic-200">
                  <Settings className="w-4 h-4 mr-2" />
                  Change Plan
                </Button>
                <Button variant="ghost" className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Cancel Subscription
                </Button>
              </div>
            </div>
          </div>
        </TiltCard>
      </motion.div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-white/5 border border-white/10 p-1">
          <TabsTrigger value="overview" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">Overview</TabsTrigger>
          <TabsTrigger value="invoices" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">Invoices</TabsTrigger>
          <TabsTrigger value="payment-methods" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">Payment Methods</TabsTrigger>
          <TabsTrigger value="carbon-offsets" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">Carbon Offsets</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <TiltCard className="p-6 glass-card">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                    <DollarSign className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-metallic-200/60">Total Spent (YTD)</p>
                  <h3 className="text-2xl font-bold text-white mt-1">$359.88</h3>
                </div>
              </TiltCard>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <TiltCard className="p-6 glass-card">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <Receipt className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-metallic-200/60">Carbon Offsets</p>
                  <h3 className="text-2xl font-bold text-white mt-1">$105.00</h3>
                </div>
              </TiltCard>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <TiltCard className="p-6 glass-card">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
                    <Calendar className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-metallic-200/60">Next Payment</p>
                  <h3 className="text-2xl font-bold text-white mt-1">$29.99</h3>
                  <p className="text-xs text-metallic-200/40 mt-1">Due Feb 15, 2024</p>
                </div>
              </TiltCard>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <TiltCard className="p-6 glass-card">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                    <CreditCard className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-metallic-200/60">Payment Methods</p>
                  <h3 className="text-2xl font-bold text-white mt-1">2 Active</h3>
                </div>
              </TiltCard>
            </motion.div>
          </div>

          {/* Recent Activity */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <TiltCard className="p-6 glass-card">
              <h3 className="text-lg font-semibold text-white mb-6">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white">Subscription renewed</div>
                      <div className="text-sm text-metallic-200/60">January 15, 2024</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-white">$29.99</div>
                    <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">Paid</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white">Carbon offset purchased</div>
                      <div className="text-sm text-metallic-200/60">January 10, 2024</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-white">$25.00</div>
                    <span className="text-xs text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">Completed</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-6">
          <TiltCard className="p-6 glass-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Invoice History</h3>
              <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 text-metallic-200">
                <Download className="w-4 h-4 mr-2" />
                Download All
              </Button>
            </div>
            <div className="space-y-3">
              {invoices.map((invoice, i) => (
                <motion.div
                  key={invoice.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-metallic-500/10 rounded-lg text-metallic-300">
                      <Receipt className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-medium text-white">Invoice {invoice.id}</div>
                      <div className="text-sm text-metallic-200/60">{invoice.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="font-medium text-white">{invoice.amount}</div>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${invoice.status === "paid" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                        }`}>
                        {invoice.status}
                      </span>
                    </div>
                    <Button variant="ghost" size="icon" className="text-metallic-200 hover:text-white hover:bg-white/10">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </TiltCard>
        </TabsContent>

        <TabsContent value="payment-methods" className="space-y-6">
          <TiltCard className="p-6 glass-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Payment Methods</h3>
              <Button size="sm" className="bg-metallic-600 hover:bg-metallic-500 text-white border-none">
                <Plus className="w-4 h-4 mr-2" />
                Add New
              </Button>
            </div>
            <div className="space-y-4">
              {paymentMethods.map((method, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-white flex items-center gap-2">
                        {method.type} •••• {method.last4}
                        {method.isDefault && (
                          <span className="text-xs bg-metallic-500/20 text-metallic-300 px-2 py-0.5 rounded-full">Default</span>
                        )}
                      </div>
                      <div className="text-sm text-metallic-200/60">Expires {method.expiry}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" className="text-metallic-200 hover:text-white hover:bg-white/10">
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10">
                      Remove
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </TiltCard>
        </TabsContent>

        <TabsContent value="carbon-offsets" className="space-y-6">
          <TiltCard className="p-6 glass-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Carbon Offset Investments</h3>
              <Button size="sm" className="bg-metallic-600 hover:bg-metallic-500 text-white border-none">
                <Plus className="w-4 h-4 mr-2" />
                Invest Now
              </Button>
            </div>
            <div className="space-y-4">
              {carbonOffsets.map((offset, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white">{offset.project}</div>
                      <div className="text-sm text-metallic-200/60">{offset.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="font-medium text-white">{offset.amount}</div>
                      <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                        {offset.status}
                      </span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-metallic-200 hover:text-white hover:bg-white/10">
                      Details
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </TiltCard>
        </TabsContent>
      </Tabs>
    </div>
  )
}
