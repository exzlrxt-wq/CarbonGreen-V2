"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Calendar,
  Download,
  Filter,
  RefreshCw
} from "lucide-react"

export default function Analytics() {
  const yearlyData = [
    { month: "Jan", footprint: 15.2, target: 12.0, offset: 2.1 },
    { month: "Feb", footprint: 14.8, target: 12.0, offset: 1.8 },
    { month: "Mar", footprint: 13.9, target: 12.0, offset: 2.3 },
    { month: "Apr", footprint: 13.1, target: 12.0, offset: 1.9 },
    { month: "May", footprint: 12.7, target: 12.0, offset: 2.5 },
    { month: "Jun", footprint: 12.4, target: 12.0, offset: 2.2 },
  ]

  const categoryBreakdown = [
    { category: "Transportation", value: 5.6, percentage: 45, trend: -12, color: "bg-chart-1" },
    { category: "Energy", value: 3.7, percentage: 30, trend: -8, color: "bg-chart-2" },
    { category: "Food", value: 1.9, percentage: 15, trend: -5, color: "bg-chart-3" },
    { category: "Waste", value: 0.8, percentage: 6, trend: -15, color: "bg-chart-4" },
    { category: "Other", value: 0.4, percentage: 4, trend: -3, color: "bg-chart-5" },
  ]

  const comparisonData = [
    { metric: "Your Average", value: "12.4 tons", trend: -8.2, color: "text-primary" },
    { metric: "Industry Average", value: "18.7 tons", trend: -2.1, color: "text-muted-foreground" },
    { metric: "National Average", value: "16.2 tons", trend: -1.5, color: "text-muted-foreground" },
    { metric: "Global Average", value: "4.8 tons", trend: 0.8, color: "text-muted-foreground" },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
    <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground">Detailed insights into your carbon footprint trends and patterns</p>
      </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Emissions</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">74.6 tons</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingDown className="w-3 h-3 mr-1" />
                -12.5% from last year
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Monthly</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">12.4 tons</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingDown className="w-3 h-3 mr-1" />
                -8.2% vs target
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Offset Projects</CardTitle>
            <PieChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">13.8 tons</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +18.5% this year
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Efficiency Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">87%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +5.2% improvement
              </span>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="trends" className="space-y-6">
        <TabsList>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
          <TabsTrigger value="comparison">Comparison</TabsTrigger>
          <TabsTrigger value="forecasting">Forecasting</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Monthly Trends Chart */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Monthly Carbon Footprint Trends</CardTitle>
                <CardDescription>Your emissions vs targets over the past 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-primary rounded-full"></div>
                        <span className="text-sm">Actual Footprint</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-chart-2 rounded-full"></div>
                        <span className="text-sm">Target</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-chart-3 rounded-full"></div>
                        <span className="text-sm">Offsets</span>
                      </div>
          </div>
        </div>

                  <div className="h-64 bg-muted rounded-lg p-4 flex items-end justify-between">
                    {yearlyData.map((item, index) => (
                      <div key={item.month} className="flex flex-col items-center space-y-2">
                        <div className="flex flex-col items-center space-y-1">
                          <div 
                            className="w-8 bg-primary rounded-t"
                            style={{ height: `${(item.footprint / 16) * 100}%` }}
                          ></div>
                          <div 
                            className="w-8 bg-chart-2 rounded-t"
                            style={{ height: `${(item.target / 16) * 100}%` }}
                          ></div>
                          <div 
                            className="w-8 bg-chart-3 rounded-t"
                            style={{ height: `${(item.offset / 16) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-muted-foreground">{item.month}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="breakdown" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Category Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Emission Sources Breakdown</CardTitle>
                <CardDescription>Detailed breakdown by category with trends</CardDescription>
              </CardHeader>
              <CardContent>
          <div className="space-y-4">
                  {categoryBreakdown.map((item) => (
                    <div key={item.category} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{item.category}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-muted-foreground">
                            {item.value} tons ({item.percentage}%)
                          </span>
                          <Badge variant={item.trend < 0 ? "default" : "destructive"} className="text-xs">
                            {item.trend > 0 ? "+" : ""}{item.trend}%
                          </Badge>
              </div>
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

            {/* Efficiency Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Efficiency Metrics</CardTitle>
                <CardDescription>Key performance indicators for sustainability</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Carbon Intensity</span>
                      <span className="font-medium">0.8 kg CO₂/$</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div className="bg-chart-1 h-2 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                    <div className="text-xs text-muted-foreground">Below industry average</div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Offset Rate</span>
                      <span className="font-medium">18.5%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div className="bg-chart-2 h-2 rounded-full" style={{ width: '18.5%' }}></div>
                    </div>
                    <div className="text-xs text-muted-foreground">Above recommended 15%</div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Reduction Rate</span>
                      <span className="font-medium">12.5%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div className="bg-chart-3 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                    <div className="text-xs text-muted-foreground">On track for 15% target</div>
                  </div>
            </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Benchmark Comparison */}
            <Card>
              <CardHeader>
                <CardTitle>Benchmark Comparison</CardTitle>
                <CardDescription>How you compare to industry and global averages</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {comparisonData.map((item) => (
                    <div key={item.metric} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{item.metric}</div>
                        <div className={`text-sm ${item.color}`}>{item.value}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={item.trend < 0 ? "default" : "destructive"} className="text-xs">
                          {item.trend > 0 ? "+" : ""}{item.trend}%
                        </Badge>
                        {item.trend < 0 ? (
                          <TrendingDown className="w-4 h-4 text-green-600" />
                        ) : (
                          <TrendingUp className="w-4 h-4 text-red-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Performance Score */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Score</CardTitle>
                <CardDescription>Overall sustainability performance rating</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">87/100</div>
                    <div className="text-sm text-muted-foreground">Excellent Performance</div>
        </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Emission Reduction</span>
                        <span>92/100</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-chart-1 h-2 rounded-full" style={{ width: '92%' }}></div>
            </div>
            </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Offset Investment</span>
                        <span>85/100</span>
            </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-chart-2 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Data Accuracy</span>
                        <span>95/100</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-chart-3 h-2 rounded-full" style={{ width: '95%' }}></div>
        </div>
      </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Goal Achievement</span>
                        <span>78/100</span>
                </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-chart-4 h-2 rounded-full" style={{ width: '78%' }}></div>
                </div>
              </div>
            </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="forecasting" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Carbon Footprint Forecasting</CardTitle>
              <CardDescription>Predictive analysis based on current trends and patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-primary mb-1">10.8 tons</div>
                    <div className="text-sm text-muted-foreground">Next Month Forecast</div>
                    <div className="text-xs text-green-600 mt-1">-12.9% improvement</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-primary mb-1">9.2 tons</div>
                    <div className="text-sm text-muted-foreground">3-Month Forecast</div>
                    <div className="text-xs text-green-600 mt-1">-25.8% improvement</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-primary mb-1">7.5 tons</div>
                    <div className="text-sm text-muted-foreground">6-Month Forecast</div>
                    <div className="text-xs text-green-600 mt-1">-39.5% improvement</div>
                  </div>
                </div>

                <div className="h-64 bg-muted rounded-lg p-4 flex items-end justify-between">
                  {/* Forecast chart placeholder */}
                  <div className="text-center text-muted-foreground">
                    <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                    <div>Forecast visualization will be displayed here</div>
              </div>
            </div>
          </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}