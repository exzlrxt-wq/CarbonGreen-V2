"use client"

import { motion } from "framer-motion"
import { TiltCard } from "@/components/ui/TiltCard"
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
  BarChart3,
  Trophy,
  Target
} from "lucide-react"
import { ImageMaskedText } from "@/components/ui/image-masked-text"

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
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <ImageMaskedText
            text="Teams"
            imageSrc="/hero-bg.png"
            className="text-3xl font-bold mb-2 tracking-tighter"
          />
          <p className="text-metallic-200/60">Collaborate with your team to track and reduce carbon emissions together.</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" className="border-white/10 hover:bg-white/5 text-metallic-200">
            <Mail className="w-4 h-4 mr-2" />
            Invitations
          </Button>
          <Button className="bg-metallic-600 hover:bg-metallic-500 text-white border-none">
            <Plus className="w-4 h-4 mr-2" />
            Create Team
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <TiltCard className="p-6 glass-card">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                <Users className="w-6 h-6" />
              </div>
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">My Teams</p>
              <h3 className="text-2xl font-bold text-white mt-1">{myTeams.length}</h3>
              <p className="text-xs text-metallic-200/40 mt-1">Active teams</p>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <TiltCard className="p-6 glass-card">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                <UserPlus className="w-6 h-6" />
              </div>
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">Total Members</p>
              <h3 className="text-2xl font-bold text-white mt-1">9</h3>
              <p className="text-xs text-metallic-200/40 mt-1">Across all teams</p>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <TiltCard className="p-6 glass-card">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                <Leaf className="w-6 h-6" />
              </div>
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">CO₂ Saved</p>
              <h3 className="text-2xl font-bold text-white mt-1">3.9 tons</h3>
              <p className="text-xs text-metallic-200/40 mt-1">This month</p>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <TiltCard className="p-6 glass-card">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
                <Trophy className="w-6 h-6" />
              </div>
            </div>
            <div>
              <p className="text-sm text-metallic-200/60">Team Rank</p>
              <h3 className="text-2xl font-bold text-white mt-1">#1</h3>
              <p className="text-xs text-metallic-200/40 mt-1">Green Office Initiative</p>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="my-teams" className="space-y-6">
        <TabsList className="bg-white/5 border border-white/10 p-1">
          <TabsTrigger value="my-teams" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">My Teams</TabsTrigger>
          <TabsTrigger value="invitations" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">Invitations</TabsTrigger>
          <TabsTrigger value="leaderboard" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">Leaderboard</TabsTrigger>
          <TabsTrigger value="discover" className="data-[state=active]:bg-metallic-600 data-[state=active]:text-white">Discover</TabsTrigger>
        </TabsList>

        <TabsContent value="my-teams" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {myTeams.map((team, index) => (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <TiltCard className="p-6 glass-card h-full group hover:border-metallic-500/30 transition-colors">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-14 h-14 border-2 border-metallic-500/20">
                        <AvatarImage src={team.avatar} />
                        <AvatarFallback className="bg-metallic-900 text-metallic-200">{team.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-metallic-300 transition-colors">{team.name}</h3>
                        <p className="text-sm text-metallic-200/60 line-clamp-1">{team.description}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge variant="outline" className={`
                        ${team.role === "Admin" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" : "bg-blue-500/10 text-blue-400 border-blue-500/20"}
                      `}>
                        {team.role === "Admin" ? <Crown className="w-3 h-3 mr-1" /> : <Shield className="w-3 h-3 mr-1" />}
                        {team.role}
                      </Badge>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-metallic-200 hover:text-white hover:bg-white/10">
                        <Settings className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-metallic-200">Monthly Goal Progress</span>
                        <span className="text-white font-medium">{team.currentProgress}/{team.monthlyGoal} tons</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(team.currentProgress / team.monthlyGoal) * 100}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-metallic-600 to-metallic-400"
                        />
                      </div>
                    </div>

                    {/* Members */}
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-metallic-200">Team Members</span>
                        <span className="text-metallic-200/60">{team.members} members</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex -space-x-3">
                          {team.membersList.slice(0, 4).map((member, i) => (
                            <Avatar key={i} className="w-9 h-9 border-2 border-black">
                              <AvatarImage src={member.avatar} />
                              <AvatarFallback className="bg-metallic-800 text-xs text-metallic-200">{member.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                          ))}
                          {team.members > 4 && (
                            <div className="w-9 h-9 rounded-full bg-metallic-900 border-2 border-black flex items-center justify-center text-xs font-medium text-white">
                              +{team.members - 4}
                            </div>
                          )}
                        </div>
                        <Button variant="ghost" size="sm" className="text-metallic-300 hover:text-white hover:bg-white/5 -mr-2">
                          <UserPlus className="w-4 h-4 mr-2" />
                          Invite
                        </Button>
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="pt-4 border-t border-white/5">
                      <div className="text-sm font-medium text-metallic-200 mb-3">Recent Achievements</div>
                      <div className="flex flex-wrap gap-2">
                        {team.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-metallic-100">
                            <Award className="w-3 h-3 text-yellow-400" />
                            {achievement}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="invitations" className="space-y-6">
          <TiltCard className="p-6 glass-card">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white">Team Invitations</h3>
              <p className="text-metallic-200/60 text-sm">Pending invitations to join teams.</p>
            </div>
            <div className="space-y-4">
              {teamInvitations.map((invitation, i) => (
                <motion.div
                  key={invitation.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-metallic-500/10 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-metallic-300" />
                    </div>
                    <div>
                      <div className="font-medium text-white">{invitation.teamName}</div>
                      <div className="text-sm text-metallic-200/60 mt-0.5">
                        Invited by <span className="text-white">{invitation.inviter}</span> • {invitation.role}
                      </div>
                      <div className="text-xs text-metallic-200/40 mt-1 italic">
                        "{invitation.message}"
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-xs text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full">
                      Expires {invitation.expires}
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <Button variant="ghost" size="sm" className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10">
                        Decline
                      </Button>
                      <Button size="sm" className="bg-metallic-600 hover:bg-metallic-500 text-white border-none">
                        Accept
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </TiltCard>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-6">
          <TiltCard className="p-6 glass-card">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white">Team Leaderboard</h3>
              <p className="text-metallic-200/60 text-sm">Top performing teams this month.</p>
            </div>
            <div className="space-y-3">
              {leaderboard.map((team, i) => (
                <motion.div
                  key={team.rank}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${team.rank === 1 ? "bg-gradient-to-r from-yellow-500/10 to-transparent border-yellow-500/20" :
                    team.rank === 2 ? "bg-gradient-to-r from-metallic-300/10 to-transparent border-metallic-300/20" :
                      team.rank === 3 ? "bg-gradient-to-r from-orange-400/10 to-transparent border-orange-400/20" :
                        "bg-white/5 border-white/5 hover:bg-white/10"
                    }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${team.rank === 1 ? "bg-yellow-500 text-black" :
                      team.rank === 2 ? "bg-metallic-300 text-black" :
                        team.rank === 3 ? "bg-orange-400 text-black" :
                          "bg-white/10 text-white"
                      }`}>
                      {team.rank}
                    </div>
                    <div>
                      <div className="font-medium text-white flex items-center gap-2">
                        {team.team}
                        {team.rank <= 3 && <Trophy className={`w-3 h-3 ${team.rank === 1 ? "text-yellow-500" :
                          team.rank === 2 ? "text-metallic-300" :
                            "text-orange-400"
                          }`} />}
                      </div>
                      <div className="text-sm text-metallic-200/60">
                        {team.members} members
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="text-right">
                      <div className="font-bold text-white">{team.co2Saved} tons</div>
                      <div className="text-xs text-metallic-200/40">CO₂ saved</div>
                    </div>
                    <div className={`p-2 rounded-full ${team.trend === "up" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                      }`}>
                      {team.trend === "up" ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingUp className="w-4 h-4 rotate-180" />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </TiltCard>
        </TabsContent>

        <TabsContent value="discover" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <TiltCard className="p-6 glass-card h-full flex flex-col group hover:border-metallic-500/30 transition-colors">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Public Teams</h3>
                <p className="text-sm text-metallic-200/60 mb-6 flex-1">Find and join open teams in your area or industry to collaborate on sustainability goals.</p>
                <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-metallic-200">
                  Browse Teams
                </Button>
              </TiltCard>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <TiltCard className="p-6 glass-card h-full flex flex-col group hover:border-metallic-500/30 transition-colors">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <BarChart3 className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Team Templates</h3>
                <p className="text-sm text-metallic-200/60 mb-6 flex-1">Quickly start a new team with pre-configured goals, challenges, and structures.</p>
                <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-metallic-200">
                  View Templates
                </Button>
              </TiltCard>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <TiltCard className="p-6 glass-card h-full flex flex-col group hover:border-metallic-500/30 transition-colors">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Team Challenges</h3>
                <p className="text-sm text-metallic-200/60 mb-6 flex-1">Compete in time-limited sustainability challenges to earn unique badges and rewards.</p>
                <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-metallic-200">
                  Join Challenges
                </Button>
              </TiltCard>
            </motion.div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}