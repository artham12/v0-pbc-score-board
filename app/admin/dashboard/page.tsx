"use client"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockPlayers, mockMatches, mockCompetitions } from "@/lib/mock-data"
import Link from "next/link"

export default function AdminDashboardPage() {
  const totalPlayers = mockPlayers.length
  const totalMatches = mockMatches.length
  const totalCompetitions = mockCompetitions.length
  const recentMatches = mockMatches.slice(0, 3)

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted pb-20 md:pb-0">
      <Header title="Admin Dashboard" showLogout={true} isAdmin={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h2>
          <p className="text-muted-foreground">Manage players, matches, and competitions</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-border shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Players</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-primary mb-2">{totalPlayers}</div>
              <p className="text-xs text-muted-foreground">Active club members</p>
            </CardContent>
          </Card>

          <Card className="border-border shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Matches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-accent mb-2">{totalMatches}</div>
              <p className="text-xs text-muted-foreground">Completed matches</p>
            </CardContent>
          </Card>

          <Card className="border-border shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Competitions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-secondary mb-2">{totalCompetitions}</div>
              <p className="text-xs text-muted-foreground">Total tournaments</p>
            </CardContent>
          </Card>

          <Card className="border-border shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Top Player</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-primary mb-2">{mockPlayers[0].name}</div>
              <p className="text-xs text-muted-foreground">{mockPlayers[0].stats.points} points</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="border-border shadow-lg mb-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage your club</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Link href="/admin/matches">
                <Button className="w-full bg-accent hover:bg-accent/90">Create Match</Button>
              </Link>
              <Link href="/admin/players">
                <Button variant="outline" className="w-full bg-transparent">
                  Manage Players
                </Button>
              </Link>
              <Link href="/admin/competitions">
                <Button variant="outline" className="w-full bg-transparent">
                  Manage Competitions
                </Button>
              </Link>
              <Link href="/admin/generate-competition">
                <Button variant="outline" className="w-full bg-transparent">
                  Generate Competition
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Matches */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle>Recent Matches</CardTitle>
            <CardDescription>Latest match activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentMatches.map((match) => (
                <div key={match.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <p className="font-semibold text-foreground">
                      {match.team1.players.map((p) => p.name).join(", ")} vs{" "}
                      {match.team2.players.map((p) => p.name).join(", ")}
                    </p>
                    <p className="text-sm text-muted-foreground">{new Date(match.date).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">
                      {match.score1} - {match.score2}
                    </p>
                    <p className="text-xs text-muted-foreground">{match.mode}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNav isAdmin={true} />
    </main>
  )
}
