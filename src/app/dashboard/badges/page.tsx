"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Award, 
  Star, 
  Trophy, 
  Target, 
  Leaf, 
  Zap, 
  TreePine, 
  Globe,
  CheckCircle,
  Lock
} from "lucide-react"

export default function BadgesPage() {
  const earnedBadges = [
    { id: 1, name: "Eco Warrior", description: "Reduced carbon footprint by 25%", icon: Leaf, color: "bg-green-500", earned: true, date: "2024-01-15" },
    { id: 2, name: "Energy Saver", description: "Used 50% renewable energy for a month", icon: Zap, color: "bg-yellow-500", earned: true, date: "2024-01-10" },
    { id: 3, name: "Carbon Reducer", description: "Achieved monthly reduction goal", icon: Target, color: "bg-blue-500", earned: true, date: "2024-01-05" },
    { id: 4, name: "Offset Champion", description: "Invested in 5 carbon offset projects", icon: TreePine, color: "bg-emerald-500", earned: true, date: "2023-12-20" },
  ]

  const availableBadges = [
    { id: 5, name: "Green Commuter", description: "Use public transport for 30 days", icon: Globe, color: "bg-cyan-500", earned: false, progress: 15, target: 30 },
    { id: 6, name: "Zero Waste", description: "Zero waste for 7 consecutive days", icon: Leaf, color: "bg-green-600", earned: false, progress: 3, target: 7 },
    { id: 7, name: "Sustainability Expert", description: "Complete all sustainability challenges", icon: Trophy, color: "bg-purple-500", earned: false, progress: 8, target: 12 },
    { id: 8, name: "Climate Hero", description: "Achieve carbon negative status", icon: Star, color: "bg-red-500", earned: false, progress: 0, target: 1 },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Achievement Badges</h1>
          <p className="text-muted-foreground">Track your sustainability achievements and unlock new badges</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="text-sm">
            <Award className="w-4 h-4 mr-1" />
            {earnedBadges.length} Badges Earned
          </Badge>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Badges</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{earnedBadges.length}</div>
            <p className="text-xs text-muted-foreground">Earned out of {earnedBadges.length + availableBadges.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">3</div>
            <p className="text-xs text-muted-foreground">New badges earned</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Progress</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">50%</div>
            <p className="text-xs text-muted-foreground">Completion rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Earned Badges */}
      <Card>
        <CardHeader>
          <CardTitle>Earned Badges</CardTitle>
          <CardDescription>Your sustainability achievements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {earnedBadges.map((badge) => (
              <div key={badge.id} className="text-center space-y-4 p-4 border rounded-lg group hover:shadow-lg transition-all duration-300">
                <div className={`w-16 h-16 ${badge.color} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform`}>
                  <badge.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{badge.name}</h3>
                  <p className="text-sm text-muted-foreground">{badge.description}</p>
                  <div className="flex items-center justify-center mt-2">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-1" />
                    <span className="text-xs text-green-600">Earned {badge.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Available Badges */}
      <Card>
        <CardHeader>
          <CardTitle>Available Badges</CardTitle>
          <CardDescription>Complete challenges to unlock these badges</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {availableBadges.map((badge) => (
              <div key={badge.id} className="text-center space-y-4 p-4 border rounded-lg group hover:shadow-lg transition-all duration-300">
                <div className={`w-16 h-16 ${badge.color} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform opacity-60`}>
                  <badge.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{badge.name}</h3>
                  <p className="text-sm text-muted-foreground">{badge.description}</p>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span>{badge.progress}/{badge.target}</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div 
                        className={`${badge.color} h-2 rounded-full transition-all duration-500`}
                        style={{ width: `${(badge.progress / badge.target) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex items-center justify-center">
                      <Lock className="w-4 h-4 text-muted-foreground mr-1" />
                      <span className="text-xs text-muted-foreground">Locked</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}