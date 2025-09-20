"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Users, 
  Plus, 
  Settings, 
  TrendingUp, 
  Award, 
  Calendar,
  Mail,
  UserPlus,
  Crown,
  Shield,
  Leaf,
  BarChart3
} from "lucide-react"

export default function TeamsPage() {
  const myTeams = [
    {
      id: 1,
      name: "Green Office Initiative",
      description: "Corporate sustainability team focused on reducing office emissions",
      members: 5,
      co2Saved: 2.1,
      role: "Admin",
      avatar: "/team-1.jpg",
      membersList: [
        { name: "John Doe", role: "Admin", avatar: "/user-1.jpg" },
        { name: "Jane Smith", role: "Member", avatar: "/user-2.jpg" },
        { name: "Mike Johnson", role: "Member", avatar: "/user-3.jpg" },
        { name: "Sarah Wilson", role: "Member", avatar: "/user-4.jpg" },
        { name: "Alex Brown", role: "Member", avatar: "/user-5.jpg" }
      ],
      achievements: ["Eco Warrior", "Team Player", "Carbon Reducer"],
      monthlyGoal: 3.0,
      currentProgress: 2.1
    },
    {
      id: 2,
      name: "Family Carbon Trackers",
      description: "Family team working together to reduce household emissions",
      members: 4,
      co2Saved: 1.8,
      role: "Member",
      avatar: "/team-2.jpg",
      membersList: [
        { name: "Emily Davis", role: "Admin", avatar: "/user-6.jpg" },
        { name: "Tom Davis", role: "Member", avatar: "/user-7.jpg" },
        { name: "Lisa Davis", role: "Member", avatar: "/user-8.jpg" },
        { name: "You", role: "Member", avatar: "/user-9.jpg" }
      ],
      achievements: ["Family First", "Home Hero"],
      monthlyGoal: 2.5,
      currentProgress: 1.8
    }
  ]

  const teamInvitations = [
    {
      id: 1,
      teamName: "Eco Warriors United",
      inviter: "Sarah Green",
      role: "Member",
      message: "Join our community of environmental activists!",
      expires: "2024-01-25"
    },
    {
      id: 2,
      teamName: "Tech Sustainability",
      inviter: "David Chen",
      role: "Moderator",
      message: "Help us make the tech industry more sustainable.",
      expires: "2024-01-28"
    }
  ]

  const leaderboard = [
    { rank: 1, team: "Green Office Initiative", co2Saved: 2.1, members: 5, trend: "up" },
    { rank: 2, team: "Eco Warriors United", co2Saved: 1.9, members: 8, trend: "up" },
    { rank: 3, team: "Family Carbon Trackers", co2Saved: 1.8, members: 4, trend: "down" },
    { rank: 4, team: "Tech Sustainability", co2Saved: 1.6, members: 6, trend: "up" },
    { rank: 5, team: "Campus Green Team", co2Saved: 1.4, members: 12, trend: "up" }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Teams</h1>
          <p className="text-muted-foreground">Collaborate with your team to track and reduce carbon emissions together</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Mail className="w-4 h-4 mr-2" />
            Invitations
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create Team
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Teams</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{myTeams.length}</div>
            <p className="text-xs text-muted-foreground">Active teams</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">9</div>
            <p className="text-xs text-muted-foreground">Across all teams</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CO₂ Saved</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">3.9 tons</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Rank</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">#1</div>
            <p className="text-xs text-muted-foreground">Green Office Initiative</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="my-teams" className="space-y-6">
        <TabsList>
          <TabsTrigger value="my-teams">My Teams</TabsTrigger>
          <TabsTrigger value="invitations">Invitations</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          <TabsTrigger value="discover">Discover</TabsTrigger>
        </TabsList>

        <TabsContent value="my-teams" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {myTeams.map((team) => (
              <Card key={team.id} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={team.avatar} />
                        <AvatarFallback>{team.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{team.name}</CardTitle>
                        <CardDescription>{team.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={team.role === "Admin" ? "default" : "secondary"}>
                        {team.role === "Admin" ? <Crown className="w-3 h-3 mr-1" /> : <Shield className="w-3 h-3 mr-1" />}
                        {team.role}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Monthly Goal Progress</span>
                      <span>{team.currentProgress}/{team.monthlyGoal} tons</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(team.currentProgress / team.monthlyGoal) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Members */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Team Members</span>
                      <span>{team.members} members</span>
                    </div>
                    <div className="flex -space-x-2">
                      {team.membersList.slice(0, 4).map((member, index) => (
                        <Avatar key={index} className="w-8 h-8 border-2 border-background">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback className="text-xs">{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      ))}
                      {team.members > 4 && (
                        <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
                          +{team.members - 4}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Recent Achievements</div>
                    <div className="flex flex-wrap gap-1">
                      {team.achievements.map((achievement, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          <Award className="w-3 h-3 mr-1" />
                          {achievement}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="text-sm text-muted-foreground">
                      {team.co2Saved} tons CO₂ saved this month
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="invitations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Team Invitations</CardTitle>
              <CardDescription>Pending invitations to join teams</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teamInvitations.map((invitation) => (
                  <div key={invitation.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium">{invitation.teamName}</div>
                        <div className="text-sm text-muted-foreground">
                          Invited by {invitation.inviter} • {invitation.role}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {invitation.message}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground">
                          Expires {invitation.expires}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Decline
                      </Button>
                      <Button size="sm">
                        Accept
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Team Leaderboard</CardTitle>
              <CardDescription>Top performing teams this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaderboard.map((team) => (
                  <div key={team.rank} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                        {team.rank}
                      </div>
                      <div>
                        <div className="font-medium">{team.team}</div>
                        <div className="text-sm text-muted-foreground">
                          {team.members} members
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-medium">{team.co2Saved} tons</div>
                        <div className="text-xs text-muted-foreground">CO₂ saved</div>
                      </div>
                      <div className="flex items-center">
                        {team.trend === "up" ? (
                          <TrendingUp className="w-4 h-4 text-green-600" />
                        ) : (
                          <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="discover" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <CardTitle>Public Teams</CardTitle>
                <CardDescription>Join teams open to everyone</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Browse Teams
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <BarChart3 className="w-5 h-5 text-primary" />
                </div>
                <CardTitle>Team Templates</CardTitle>
                <CardDescription>Pre-configured team setups</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  View Templates
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <CardTitle>Team Challenges</CardTitle>
                <CardDescription>Compete in sustainability challenges</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Join Challenges
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}