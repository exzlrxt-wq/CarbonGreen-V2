"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  TreePine, 
  Zap, 
  Droplets, 
  Heart,
  Star,
  Shield,
  Globe,
  Leaf,
  ShoppingCart,
  Filter,
  Search,
  TrendingUp
} from "lucide-react"

export default function MarketplacePage() {
  const offsetProjects = [
    {
      id: 1,
      name: "REDD+ Amazon Forest Protection - Jari Pará",
      description: "Protect 1.2M hectares of Amazon rainforest from deforestation through community-based conservation",
      type: "Forest Conservation",
      price: 18.50,
      rating: 4.9,
      verified: true,
      impact: "Very High",
      location: "Pará, Brazil",
      icon: TreePine,
      color: "bg-green-600",
      features: ["VCS Verified", "UN-REDD+ Program", "Indigenous rights", "Biodiversity protection"],
      co2PerDollar: 0.054,
      methodology: "VM0007",
      vintage: "2023",
      registry: "Verra VCS",
      co2Available: 125000,
      co2Retired: 45000,
      projectDeveloper: "BioCarbon Partners",
      sdgAlignment: ["Climate Action", "Life on Land", "Reduced Inequalities"]
    },
    {
      id: 2,
      name: "Wind Power Project - Rajasthan",
      description: "50MW wind energy project displacing coal-fired electricity in India's grid",
      type: "Renewable Energy",
      price: 12.75,
      rating: 4.7,
      verified: true,
      impact: "High",
      location: "Rajasthan, India",
      icon: Zap,
      color: "bg-yellow-500",
      features: ["Gold Standard certified", "CDM methodology", "Grid integration", "Local employment"],
      co2PerDollar: 0.078,
      methodology: "ACM0002",
      vintage: "2024",
      registry: "Gold Standard",
      co2Available: 85000,
      co2Retired: 32000,
      projectDeveloper: "ReNew Power",
      sdgAlignment: ["Affordable Clean Energy", "Climate Action", "Decent Work"]
    },
    {
      id: 3,
      name: "Ocean Plastic Recovery - Great Pacific Garbage Patch",
      description: "Remove 1,000 tons of plastic waste from ocean gyres using advanced collection systems",
      type: "Ocean Conservation",
      price: 25.00,
      rating: 4.8,
      verified: true,
      impact: "High",
      location: "North Pacific Ocean",
      icon: Droplets,
      color: "bg-blue-600",
      features: ["Ocean Cleanup certified", "Marine ecosystem restoration", "Plastic recycling", "Research data"],
      co2PerDollar: 0.04,
      methodology: "Ocean Plastic Recovery",
      vintage: "2024",
      registry: "Ocean Cleanup",
      co2Available: 15000,
      co2Retired: 8500,
      projectDeveloper: "The Ocean Cleanup",
      sdgAlignment: ["Life Below Water", "Climate Action", "Responsible Consumption"]
    },
    {
      id: 4,
      name: "Mangrove Restoration - Sundarbans Delta",
      description: "Restore 500 hectares of mangrove forests in the world's largest delta ecosystem",
      type: "Wetland Restoration",
      price: 22.30,
      rating: 4.8,
      verified: true,
      impact: "Very High",
      location: "Sundarbans, Bangladesh",
      icon: Heart,
      color: "bg-emerald-600",
      features: ["VCS Nature-based", "Coastal protection", "Blue carbon", "Fishery support"],
      co2PerDollar: 0.045,
      methodology: "VM0033",
      vintage: "2023",
      registry: "Verra VCS",
      co2Available: 75000,
      co2Retired: 28000,
      projectDeveloper: "Wildlife Conservation Society",
      sdgAlignment: ["Life Below Water", "Climate Action", "Life on Land"]
    },
    {
      id: 5,
      name: "Solar Farm - Mojave Desert",
      description: "200MW concentrated solar power plant with thermal storage in California",
      type: "Renewable Energy",
      price: 8.90,
      rating: 4.6,
      verified: true,
      impact: "High",
      location: "California, USA",
      icon: Zap,
      color: "bg-orange-500",
      features: ["CARB certified", "Energy storage", "Grid stability", "Desert restoration"],
      co2PerDollar: 0.112,
      methodology: "ACM0002",
      vintage: "2024",
      registry: "CARB",
      co2Available: 180000,
      co2Retired: 95000,
      projectDeveloper: "BrightSource Energy",
      sdgAlignment: ["Affordable Clean Energy", "Climate Action", "Industry Innovation"]
    },
    {
      id: 6,
      name: "Reforestation - Mount Kenya Watershed",
      description: "Plant 2M native trees to restore watershed and create community carbon sinks",
      type: "Reforestation",
      price: 6.50,
      rating: 4.5,
      verified: true,
      impact: "High",
      location: "Mount Kenya, Kenya",
      icon: Leaf,
      color: "bg-green-700",
      features: ["Plan Vivo certified", "Community forestry", "Water conservation", "Soil restoration"],
      co2PerDollar: 0.154,
      methodology: "Plan Vivo",
      vintage: "2023",
      registry: "Plan Vivo",
      co2Available: 95000,
      co2Retired: 42000,
      projectDeveloper: "Green Belt Movement",
      sdgAlignment: ["Life on Land", "Climate Action", "Clean Water", "No Poverty"]
    },
    {
      id: 7,
      name: "Direct Air Capture - Orca Plant",
      description: "World's largest direct air capture facility removing CO₂ directly from atmosphere",
      type: "Carbon Removal",
      price: 85.00,
      rating: 4.9,
      verified: true,
      impact: "Very High",
      location: "Iceland",
      icon: Shield,
      color: "bg-purple-600",
      features: ["Puro Earth certified", "Permanent storage", "Geological sequestration", "Innovation"],
      co2PerDollar: 0.012,
      methodology: "Direct Air Capture",
      vintage: "2024",
      registry: "Puro Earth",
      co2Available: 4000,
      co2Retired: 1200,
      projectDeveloper: "Climeworks",
      sdgAlignment: ["Climate Action", "Industry Innovation", "Partnerships"]
    },
    {
      id: 8,
      name: "Improved Cookstoves - Sub-Saharan Africa",
      description: "Distribute 50,000 efficient cookstoves reducing deforestation and indoor air pollution",
      type: "Energy Efficiency",
      price: 14.20,
      rating: 4.4,
      verified: true,
      impact: "High",
      location: "Ghana, Nigeria, Kenya",
      icon: Heart,
      color: "bg-red-500",
      features: ["Gold Standard certified", "Health benefits", "Deforestation prevention", "Women empowerment"],
      co2PerDollar: 0.07,
      methodology: "AMS-II.G",
      vintage: "2023",
      registry: "Gold Standard",
      co2Available: 65000,
      co2Retired: 38000,
      projectDeveloper: "Clean Cooking Alliance",
      sdgAlignment: ["Good Health", "Gender Equality", "Climate Action", "No Poverty"]
    }
  ]

  const categories = [
    { name: "All Projects", count: 8, icon: Globe },
    { name: "Forest Conservation", count: 1, icon: TreePine },
    { name: "Renewable Energy", count: 2, icon: Zap },
    { name: "Ocean Conservation", count: 1, icon: Droplets },
    { name: "Reforestation", count: 1, icon: Leaf },
    { name: "Carbon Removal", count: 1, icon: Shield },
    { name: "Energy Efficiency", count: 1, icon: Heart },
    { name: "Wetland Restoration", count: 1, icon: Heart }
  ]

  const myInvestments = [
    { project: "REDD+ Amazon Forest Protection - Jari Pará", amount: "$185.00", date: "2024-01-15", status: "Active", co2Offset: "10.0 tons" },
    { project: "Wind Power Project - Rajasthan", amount: "$127.50", date: "2024-01-10", status: "Active", co2Offset: "10.0 tons" },
    { project: "Solar Farm - Mojave Desert", amount: "$89.00", date: "2024-01-05", status: "Active", co2Offset: "10.0 tons" },
    { project: "Mangrove Restoration - Sundarbans Delta", amount: "$223.00", date: "2023-12-28", status: "Active", co2Offset: "10.0 tons" },
    { project: "Reforestation - Mount Kenya Watershed", amount: "$65.00", date: "2023-12-20", status: "Active", co2Offset: "10.0 tons" },
    { project: "Ocean Plastic Recovery - Great Pacific Garbage Patch", amount: "$250.00", date: "2023-12-15", status: "Completed", co2Offset: "10.0 tons" },
    { project: "Improved Cookstoves - Sub-Saharan Africa", amount: "$142.00", date: "2023-12-10", status: "Completed", co2Offset: "10.0 tons" },
    { project: "Direct Air Capture - Orca Plant", amount: "$170.00", date: "2023-11-30", status: "Completed", co2Offset: "2.0 tons" }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Carbon Offset Marketplace</h1>
          <p className="text-muted-foreground">Invest in verified carbon offset projects to neutralize your emissions</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">$1,247.50</div>
            <p className="text-xs text-muted-foreground">This year</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CO₂ Offset</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">87.3 tons</div>
            <p className="text-xs text-muted-foreground">Neutralized</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <TreePine className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">5</div>
            <p className="text-xs text-muted-foreground">Currently supporting</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Impact Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">9.2/10</div>
            <p className="text-xs text-muted-foreground">Environmental impact</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="projects" className="space-y-6">
        <TabsList>
          <TabsTrigger value="projects">All Projects</TabsTrigger>
          <TabsTrigger value="my-investments">My Investments</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-6">
          {/* Categories Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button key={category.name} variant="outline" size="sm">
                <category.icon className="w-4 h-4 mr-2" />
                {category.name} ({category.count})
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offsetProjects.map((project) => (
              <Card key={project.id} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 ${project.color} rounded-lg flex items-center justify-center`}>
                      <project.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{project.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-primary">${project.price}</div>
                      <div className="text-sm text-muted-foreground">per ton CO₂</div>
                    </div>
                    <div className="text-right">
                      <Badge variant={project.impact === "High" ? "default" : "secondary"}>
                        {project.impact} Impact
                      </Badge>
                      {project.verified && (
                        <div className="flex items-center mt-1">
                          <Shield className="w-3 h-3 text-green-600 mr-1" />
                          <span className="text-xs text-green-600">Verified</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Location:</span>
                      <span className="font-medium">{project.location}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Registry:</span>
                      <span className="font-medium">{project.registry}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Vintage:</span>
                      <span className="font-medium">{project.vintage}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Available:</span>
                      <span className="font-medium">{project.co2Available.toLocaleString()} tons</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Retired:</span>
                      <span className="font-medium">{project.co2Retired.toLocaleString()} tons</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-medium">Key Features:</div>
                    <div className="flex flex-wrap gap-1">
                      {project.features.map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-medium">SDG Alignment:</div>
                    <div className="flex flex-wrap gap-1">
                      {project.sdgAlignment.map((sdg, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {sdg}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-medium">Project Developer:</div>
                    <div className="text-sm text-muted-foreground">{project.projectDeveloper}</div>
                  </div>

                  <Button className="w-full group-hover:bg-primary/90">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Invest Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="my-investments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>My Carbon Offset Investments</CardTitle>
              <CardDescription>Track your environmental impact investments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {myInvestments.map((investment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <TreePine className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium">{investment.project}</div>
                        <div className="text-sm text-muted-foreground">{investment.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-medium text-primary">{investment.amount}</div>
                        <div className="text-sm text-muted-foreground">{investment.co2Offset} CO₂</div>
                        <Badge variant={investment.status === "Active" ? "default" : "secondary"}>
                          {investment.status}
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.slice(1).map((category) => (
              <Card key={category.name} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <category.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{category.name}</CardTitle>
                      <CardDescription>{category.count} projects available</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    View Projects
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}