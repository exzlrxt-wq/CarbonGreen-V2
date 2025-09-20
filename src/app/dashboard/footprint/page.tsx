"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Plus, 
  Car, 
  Home, 
  Utensils, 
  Plane,
  Trash2,
  Edit,
  Calculator,
  TrendingUp,
  Calendar,
  Target
} from "lucide-react"

export default function FootprintPage() {
  const recentEntries = [
    { id: 1, type: "Transportation", description: "Car trip to work", amount: "25 km", co2: "6.2 kg", date: "2 hours ago", icon: Car },
    { id: 2, type: "Energy", description: "Home electricity usage", amount: "150 kWh", co2: "67.5 kg", date: "1 day ago", icon: Home },
    { id: 3, type: "Food", description: "Grocery shopping", amount: "2.5 kg", co2: "12.3 kg", date: "2 days ago", icon: Utensils },
    { id: 4, type: "Transportation", description: "Flight to NYC", amount: "500 km", co2: "125.8 kg", date: "3 days ago", icon: Plane },
  ]

  const activityTypes = [
    { name: "Transportation", icon: Car, color: "bg-chart-1" },
    { name: "Energy", icon: Home, color: "bg-chart-2" },
    { name: "Food", icon: Utensils, color: "bg-chart-3" },
    { name: "Waste", icon: Trash2, color: "bg-chart-4" },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Carbon Footprint</h1>
          <p className="text-muted-foreground">Track and calculate your carbon emissions from daily activities</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Entry
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">0.8 tons</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                -12% from last month
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">23</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Average</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">26.7 kg</div>
            <p className="text-xs text-muted-foreground">CO₂ per day</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Efficiency Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">87%</div>
            <p className="text-xs text-muted-foreground">Above average</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="calculator" className="space-y-6">
        <TabsList>
          <TabsTrigger value="calculator">Calculator</TabsTrigger>
          <TabsTrigger value="entries">Recent Entries</TabsTrigger>
          <TabsTrigger value="categories">By Category</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="calculator" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Calculator Form */}
            <Card>
              <CardHeader>
                <CardTitle>Add New Entry</CardTitle>
                <CardDescription>Calculate carbon emissions for a new activity</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Activity Type</label>
                  <select className="w-full px-3 py-2 border border-input rounded-md bg-background">
                    <option>Transportation</option>
                    <option>Energy</option>
                    <option>Food</option>
                    <option>Waste</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                    placeholder="e.g., 50km car trip to work"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Amount</label>
                    <input 
                      type="number" 
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      placeholder="50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Unit</label>
                    <select className="w-full px-3 py-2 border border-input rounded-md bg-background">
                      <option>km</option>
                      <option>kWh</option>
                      <option>kg</option>
                      <option>liters</option>
                      <option>miles</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Date</label>
                  <input 
                    type="date" 
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                    defaultValue={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <Button className="w-full">
                  <Calculator className="w-4 h-4 mr-2" />
                  Calculate & Add Entry
                </Button>
              </CardContent>
            </Card>

            {/* Quick Add Options */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Add</CardTitle>
                <CardDescription>Common activities with pre-filled values</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activityTypes.map((activity) => (
                    <Button 
                      key={activity.name} 
                      variant="outline" 
                      className="w-full justify-start h-auto p-4"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 ${activity.color} rounded-lg flex items-center justify-center`}>
                          <activity.icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-left">
                          <div className="font-medium">{activity.name}</div>
                          <div className="text-sm text-muted-foreground">Add new entry</div>
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="entries" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Entries</CardTitle>
              <CardDescription>Your latest carbon footprint entries</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentEntries.map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                        <entry.icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="font-medium">{entry.description}</div>
                        <div className="text-sm text-muted-foreground">
                          {entry.amount} • {entry.date}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-medium text-primary">{entry.co2}</div>
                        <div className="text-sm text-muted-foreground">{entry.type}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activityTypes.map((activity) => (
              <Card key={activity.name}>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${activity.color} rounded-lg flex items-center justify-center`}>
                      <activity.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{activity.name}</CardTitle>
                      <CardDescription>This month's emissions</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-2xl font-bold text-primary">2.4 tons</div>
                    <div className="text-sm text-muted-foreground">45% of total emissions</div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div className={`${activity.color} h-2 rounded-full`} style={{ width: '45%' }}></div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>vs last month</span>
                      <span className="text-green-600">-8.2%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Emission Trends</CardTitle>
                <CardDescription>Your carbon footprint over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <TrendingUp className="w-12 h-12 mx-auto mb-2" />
                    <div>Chart visualization will be displayed here</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
                <CardDescription>Tips to reduce your carbon footprint</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="font-medium mb-2">Switch to Public Transport</div>
                    <div className="text-sm text-muted-foreground mb-2">
                      Using public transport for your daily commute could reduce emissions by 40%
                    </div>
                    <Badge variant="secondary">High Impact</Badge>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="font-medium mb-2">Reduce Energy Consumption</div>
                    <div className="text-sm text-muted-foreground mb-2">
                      Switching to LED bulbs and reducing heating could save 15% on energy
                    </div>
                    <Badge variant="secondary">Medium Impact</Badge>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="font-medium mb-2">Eat More Plant-Based Foods</div>
                    <div className="text-sm text-muted-foreground mb-2">
                      Reducing meat consumption by 50% could cut food emissions by 30%
                    </div>
                    <Badge variant="secondary">Medium Impact</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}