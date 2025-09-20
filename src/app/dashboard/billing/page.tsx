"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
  Settings
} from "lucide-react"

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Billing & Payments</h1>
          <p className="text-muted-foreground">Manage your subscription, payments, and carbon offset investments</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download Invoice
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Payment Method
          </Button>
        </div>
      </div>

      {/* Current Plan */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>Your active subscription details</CardDescription>
            </div>
            <Badge variant="default" className="bg-green-100 text-green-800">
              <CheckCircle className="w-3 h-3 mr-1" />
              Active
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-2xl font-bold text-primary">{currentPlan.name}</div>
              <div className="text-3xl font-bold text-foreground mt-2">
                {currentPlan.price}
                <span className="text-lg font-normal text-muted-foreground">/{currentPlan.period}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">Next billing: February 15, 2024</div>
            </div>
            
            <div className="md:col-span-2">
              <div className="space-y-2">
                <h4 className="font-medium">Plan Features</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {currentPlan.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 mt-6 pt-6 border-t">
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Change Plan
            </Button>
            <Button variant="outline">
              <AlertCircle className="w-4 h-4 mr-2" />
              Cancel Subscription
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="payment-methods">Payment Methods</TabsTrigger>
          <TabsTrigger value="carbon-offsets">Carbon Offsets</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">$359.88</div>
                <p className="text-xs text-muted-foreground">This year</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Carbon Offsets</CardTitle>
                <Receipt className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">$105.00</div>
                <p className="text-xs text-muted-foreground">Total invested</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Next Payment</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">$29.99</div>
                <p className="text-xs text-muted-foreground">Due Feb 15, 2024</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Payment Methods</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">2</div>
                <p className="text-xs text-muted-foreground">Active cards</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest billing and payment activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div>
                      <div className="font-medium">Subscription renewed</div>
                      <div className="text-sm text-muted-foreground">January 15, 2024</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">$29.99</div>
                    <Badge variant="default" className="text-xs">Paid</Badge>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div>
                      <div className="font-medium">Carbon offset purchased</div>
                      <div className="text-sm text-muted-foreground">January 10, 2024</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">$25.00</div>
                    <Badge variant="default" className="text-xs">Completed</Badge>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div>
                      <div className="font-medium">Payment method updated</div>
                      <div className="text-sm text-muted-foreground">January 5, 2024</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">-</div>
                    <Badge variant="secondary" className="text-xs">Updated</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Invoice History</CardTitle>
              <CardDescription>Download and view your past invoices</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {invoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Receipt className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">Invoice {invoice.id}</div>
                        <div className="text-sm text-muted-foreground">{invoice.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-medium">{invoice.amount}</div>
                        <Badge variant={invoice.status === "paid" ? "default" : "destructive"} className="text-xs">
                          {invoice.status}
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment-methods" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
              <CardDescription>Manage your saved payment methods</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {paymentMethods.map((method, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <CreditCard className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{method.type} •••• {method.last4}</div>
                        <div className="text-sm text-muted-foreground">Expires {method.expiry}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {method.isDefault && (
                        <Badge variant="default" className="text-xs">Default</Badge>
                      )}
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t">
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Payment Method
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="carbon-offsets" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Carbon Offset Investments</CardTitle>
              <CardDescription>Track your environmental impact investments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {carbonOffsets.map((offset, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium">{offset.project}</div>
                        <div className="text-sm text-muted-foreground">{offset.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-medium">{offset.amount}</div>
                        <Badge variant="default" className="text-xs">
                          {offset.status}
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t">
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Invest in Carbon Offsets
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
