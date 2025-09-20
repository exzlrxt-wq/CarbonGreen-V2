"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  TrendingUp, 
  TrendingDown, 
  Leaf, 
  TreePine, 
  Zap, 
  Car, 
  Home, 
  Utensils,
  BarChart3,
  Target,
  Award,
  Calendar,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"

export default function Dashboard() {
  const currentFootprint = 12.4
  const targetFootprint = 8.0
  const progress = ((targetFootprint - currentFootprint) / targetFootprint) * 100

  const monthlyData = [
    { month: "Jan", value: 15.2 },
    { month: "Feb", value: 14.8 },
    { month: "Mar", value: 13.9 },
    { month: "Apr", value: 13.1 },
    { month: "May", value: 12.7 },
    { month: "Jun", value: 12.4 },
  ]

  const categoryData = [
    { category: "Transportation", value: 5.6, percentage: 45, color: "bg-chart-1" },
    { category: "Energy", value: 3.7, percentage: 30, color: "bg-chart-2" },
    { category: "Food", value: 1.9, percentage: 15, color: "bg-chart-3" },
    { category: "Other", value: 1.2, percentage: 10, color: "bg-chart-4" },
  ]

  const recentActivities = [
    { action: "Added flight data", time: "2 hours ago", impact: "+2.1 tons CO₂" },
    { action: "Completed carbon offset", time: "1 day ago", impact: "-1.5 tons CO₂" },
    { action: "Updated energy usage", time: "2 days ago", impact: "+0.3 tons CO₂" },
    { action: "Added vehicle data", time: "3 days ago", impact: "+1.2 tons CO₂" },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Track your carbon footprint and sustainability progress</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="text-sm">
            <Calendar className="w-4 h-4 mr-1" />
            Last updated: Today
          </Badge>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Footprint</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{currentFootprint} tons</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <ArrowDownRight className="w-3 h-3 mr-1" />
                -8.2% from last month
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Target Progress</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{Math.round(progress)}%</div>
            <p className="text-xs text-muted-foreground">
              {targetFootprint - currentFootprint} tons to go
            </p>
            <Progress value={Math.abs(progress)} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Carbon Offsets</CardTitle>
            <TreePine className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">3.2 tons</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <ArrowUpRight className="w-3 h-3 mr-1" />
                +1.5 this month
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">12</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <ArrowUpRight className="w-3 h-3 mr-1" />
                +2 this week
              </span>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="activities">Recent Activities</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Carbon Footprint Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Carbon Footprint Breakdown</CardTitle>
                <CardDescription>Your emissions by category this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryData.map((item) => (
                    <div key={item.category} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{item.category}</span>
                        <span className="text-sm text-muted-foreground">
                          {item.value} tons ({item.percentage}%)
                        </span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div 
                          className={`${item.color} h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${item.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Trend</CardTitle>
                <CardDescription>Your carbon footprint over the past 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-primary">{currentFootprint}</div>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingDown className="w-4 h-4 mr-1" />
                      -8.2% from last month
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">Tons CO₂ equivalent</div>
                  <div className="h-48 bg-muted rounded-lg p-4 flex items-end justify-between">
                    {monthlyData.map((item, index) => (
                      <div key={item.month} className="flex flex-col items-center space-y-2">
                        <div 
                          className="w-8 bg-primary rounded-t transition-all duration-500 hover:bg-primary/80"
                          style={{ height: `${(item.value / 16) * 100}%` }}
                        ></div>
                        <span className="text-xs text-muted-foreground">{item.month}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks to manage your carbon footprint</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button variant="outline" className="h-20 flex flex-col items-center space-y-2">
                  <Car className="w-6 h-6" />
                  <span className="text-sm">Add Trip</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center space-y-2">
                  <Home className="w-6 h-6" />
                  <span className="text-sm">Energy Usage</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center space-y-2">
                  <Utensils className="w-6 h-6" />
                  <span className="text-sm">Food Log</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center space-y-2">
                  <TreePine className="w-6 h-6" />
                  <span className="text-sm">Buy Offsets</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Detailed Analytics</CardTitle>
                <CardDescription>Comprehensive view of your carbon footprint data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="text-sm font-medium">This Month</div>
                      <div className="text-2xl font-bold text-primary">{currentFootprint} tons</div>
                      <div className="text-xs text-green-600 flex items-center">
                        <TrendingDown className="w-3 h-3 mr-1" />
                        -8.2% vs last month
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">This Year</div>
                      <div className="text-2xl font-bold text-primary">89.3 tons</div>
                      <div className="text-xs text-green-600 flex items-center">
                        <TrendingDown className="w-3 h-3 mr-1" />
                        -12.5% vs last year
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-medium">Emission Sources</h4>
                    {categoryData.map((item) => (
                      <div key={item.category} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                          <span className="text-sm">{item.category}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">{item.value} tons</div>
                          <div className="text-xs text-muted-foreground">{item.percentage}%</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Goals & Targets</CardTitle>
                <CardDescription>Your sustainability objectives</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Monthly Target</span>
                    <span>8.0 tons</span>
                  </div>
                  <Progress value={Math.abs(progress)} />
                  <div className="text-xs text-muted-foreground">
                    {Math.abs(targetFootprint - currentFootprint).toFixed(1)} tons remaining
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Yearly Target</span>
                    <span>100 tons</span>
                  </div>
                  <Progress value={75} />
                  <div className="text-xs text-muted-foreground">
                    25 tons remaining
                  </div>
                </div>

                <div className="pt-4 space-y-2">
                  <h4 className="font-medium text-sm">Achievements</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <Award className="w-4 h-4 text-yellow-500" />
                      <span>Eco Warrior</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Award className="w-4 h-4 text-green-500" />
                      <span>Carbon Reducer</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Award className="w-4 h-4 text-blue-500" />
                      <span>Offset Champion</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="activities" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>Your latest carbon footprint activities and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <div>
                        <div className="font-medium">{activity.action}</div>
                        <div className="text-sm text-muted-foreground">{activity.time}</div>
                      </div>
                    </div>
                    <Badge variant={activity.impact.startsWith('+') ? "destructive" : "default"}>
                      {activity.impact}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}