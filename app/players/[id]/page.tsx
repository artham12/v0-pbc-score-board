"use client"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockPlayers, mockMatches } from "@/lib/mock-data"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function PlayerProfilePage() {
  const params = useParams()
  const playerId = params.id as string
  const player = mockPlayers.find((p) => p.id === playerId)
  const playerMatches = mockMatches.filter(
    (m) => m.team1.players.some((p) => p.id === playerId) || m.team2.players.some((p) => p.id === playerId),
  )

  if (!player) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background to-muted">
        <Header title="Player Profile" showLogout={true} />
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground">Player not found</p>
          <Link href="/players">
            <Button className="mt-4">Back to Players</Button>
          </Link>
        </div>
      </main>
    )
  }

  const getMedalColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "from-yellow-400 to-yellow-600"
      case 2:
        return "from-gray-300 to-gray-500"
      case 3:
        return "from-orange-400 to-orange-600"
      default:
        return "from-primary to-accent"
    }
  }

  const getMedalEmoji = (rank: number) => {
    switch (rank) {
      case 1:
        return "🥇"
      case 2:
        return "🥈"
      case 3:
        return "🥉"
      default:
        return "⭐"
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted pb-20 md:pb-0">
      <Header title="Player Profile" showLogout={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Profile Card - Like Soccer Player Card */}
        <div className="mb-8">
          <Card className="border-border shadow-2xl overflow-hidden">
            <div className={`relative h-96 bg-gradient-to-br ${getMedalColor(player.stats.rank)} overflow-hidden`}>
              {player.photoUrl ? (
                <img
                  src={player.photoUrl || "/placeholder.svg"}
                  alt={player.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-muted">
                  <span className="text-9xl">👤</span>
                </div>
              )}

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              {/* Medal Badge */}
              <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white/95 flex items-center justify-center shadow-lg border-4 border-white">
                <span className="text-4xl">{getMedalEmoji(player.stats.rank)}</span>
              </div>

              {/* Player Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-2">{player.name}</h1>
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-sm text-white/80">Rank</p>
                    <p className="text-2xl font-bold">#{player.stats.rank}</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-sm text-white/80">Points</p>
                    <p className="text-2xl font-bold">{player.stats.points}</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-sm text-white/80">Win Rate</p>
                    <p className="text-2xl font-bold">{(player.stats.winRate * 100).toFixed(0)}%</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-border shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Matches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{player.stats.totalMatches}</div>
              <p className="text-xs text-muted-foreground mt-1">MP</p>
            </CardContent>
          </Card>
          <Card className="border-border shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Wins</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{player.stats.wins}</div>
              <p className="text-xs text-muted-foreground mt-1">W</p>
            </CardContent>
          </Card>
          <Card className="border-border shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Losses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{player.stats.losses}</div>
              <p className="text-xs text-muted-foreground mt-1">L</p>
            </CardContent>
          </Card>
          <Card className="border-border shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Win Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{(player.stats.winRate * 100).toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground mt-1">WR</p>
            </CardContent>
          </Card>
        </div>

        {/* Player Info Card */}
        <Card className="border-border shadow-lg mb-8">
          <CardHeader>
            <CardTitle>Player Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <p className="font-semibold text-foreground">{player.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Joined</p>
                <p className="font-semibold text-foreground">{new Date(player.joinedAt).toLocaleDateString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Matches */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle>Recent Matches</CardTitle>
            <CardDescription>Latest match history</CardDescription>
          </CardHeader>
          <CardContent>
            {playerMatches.length === 0 ? (
              <p className="text-muted-foreground">No matches yet</p>
            ) : (
              <div className="space-y-3">
                {playerMatches.map((match) => {
                  const isTeam1 = match.team1.players.some((p) => p.id === playerId)
                  const playerScore = isTeam1 ? match.score1 : match.score2
                  const opponentScore = isTeam1 ? match.score2 : match.score1
                  const won = (isTeam1 && match.winner === "team1") || (!isTeam1 && match.winner === "team2")

                  return (
                    <div
                      key={match.id}
                      className={`p-4 border border-border rounded-lg transition-colors ${
                        won ? "bg-green-500/10 border-green-500/30" : "bg-red-500/10 border-red-500/30"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-foreground">
                            {isTeam1 ? "Team 1" : "Team 2"} vs {isTeam1 ? "Team 2" : "Team 1"}
                          </p>
                          <p className="text-sm text-muted-foreground">{new Date(match.date).toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                          <p className={`font-bold text-lg ${won ? "text-green-600" : "text-red-600"}`}>
                            {playerScore} - {opponentScore}
                          </p>
                          <p className={`text-sm font-semibold ${won ? "text-green-600" : "text-red-600"}`}>
                            {won ? "Won" : "Lost"}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Back Button */}
        <div className="mt-8">
          <Link href="/players">
            <Button variant="outline" className="bg-transparent">
              Back to Players
            </Button>
          </Link>
        </div>
      </div>

      <BottomNav />
    </main>
  )
}
