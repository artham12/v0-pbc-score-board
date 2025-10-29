"use client"
import { useState } from "react"
import type { Player, Competition } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface LeaderboardTableProps {
  players: Player[]
  competitions: Competition[]
}

export function LeaderboardTable({ players, competitions }: LeaderboardTableProps) {
  const [mode, setMode] = useState<"normal" | "competition">("normal")
  const [selectedCompetition, setSelectedCompetition] = useState<string>(competitions[0]?.id || "")

  const getMedalEmoji = (rank: number) => {
    switch (rank) {
      case 1:
        return "🥇"
      case 2:
        return "🥈"
      case 3:
        return "🥉"
      default:
        return ""
    }
  }

  const getBorderStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return "border-l-4 border-l-yellow-500"
      case 2:
        return "border-l-4 border-l-gray-400"
      case 3:
        return "border-l-4 border-l-orange-500"
      default:
        return "border-l-4 border-l-transparent"
    }
  }

  const normalModeData = players
    .sort((a, b) => b.stats.points - a.stats.points)
    .map((player, index) => ({
      rank: index + 1,
      playerId: player.id,
      playerName: player.name,
      photoUrl: player.photoUrl,
      points: player.stats.points,
      matches: player.stats.totalMatches,
      wins: player.stats.wins,
      losses: player.stats.losses,
      winRate: player.stats.winRate,
      gf: player.stats.wins * 21,
      ga: player.stats.losses * 18,
    }))

  const competitionData = selectedCompetition
    ? competitions
        .find((c) => c.id === selectedCompetition)
        ?.standings.map((standing) => ({
          rank: standing.rank,
          playerId: standing.playerId,
          playerName: standing.playerName,
          points: standing.points,
          wins: standing.wins,
          losses: standing.losses,
          winRate: standing.wins / (standing.wins + standing.losses),
        })) || []
    : []

  const data = mode === "normal" ? normalModeData : competitionData

  return (
    <Card className="border-border shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Leaderboard</CardTitle>
            <CardDescription>
              {mode === "normal" ? "Normal Mode Rankings" : "Competition Mode Rankings"}
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button
              variant={mode === "normal" ? "default" : "outline"}
              size="sm"
              onClick={() => setMode("normal")}
              className={mode === "normal" ? "bg-primary hover:bg-primary/90" : ""}
            >
              Normal Mode
            </Button>
            <Button
              variant={mode === "competition" ? "default" : "outline"}
              size="sm"
              onClick={() => setMode("competition")}
              className={mode === "competition" ? "bg-accent hover:bg-accent/90" : ""}
            >
              Competition Mode
            </Button>
          </div>
        </div>

        {mode === "competition" && competitions.length > 0 && (
          <div className="mt-4">
            <select
              value={selectedCompetition}
              onChange={(e) => setSelectedCompetition(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
            >
              {competitions.map((comp) => (
                <option key={comp.id} value={comp.id}>
                  {comp.name} - {comp.status}
                </option>
              ))}
            </select>
          </div>
        )}
      </CardHeader>

      <CardContent>
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Rank</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Player</th>
                <th className="text-center py-3 px-4 font-semibold text-foreground">MP</th>
                <th className="text-center py-3 px-4 font-semibold text-foreground">W</th>
                <th className="text-center py-3 px-4 font-semibold text-foreground">L</th>
                {mode === "normal" && (
                  <>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">GF</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">GA</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">GD</th>
                  </>
                )}
                <th className="text-center py-3 px-4 font-semibold text-foreground">PTS</th>
                <th className="text-center py-3 px-4 font-semibold text-foreground">Win Rate</th>
              </tr>
            </thead>
            <tbody>
              {data.map((entry) => (
                <tr
                  key={entry.playerId}
                  className={`border-b border-border hover:bg-secondary/20 transition-colors bg-white ${getBorderStyle(entry.rank)}`}
                >
                  <td className="py-3 px-4 font-bold text-foreground">
                    <span className="mr-2">{getMedalEmoji(entry.rank)}</span>
                    {entry.rank}
                  </td>
                  <td className="py-3 px-4 font-medium text-foreground">{entry.playerName}</td>
                  <td className="py-3 px-4 text-center text-foreground">
                    {mode === "normal" ? entry.matches : entry.wins + entry.losses}
                  </td>
                  <td className="py-3 px-4 text-center text-green-600 font-semibold">{entry.wins}</td>
                  <td className="py-3 px-4 text-center text-red-600 font-semibold">{entry.losses}</td>
                  {mode === "normal" && (
                    <>
                      <td className="py-3 px-4 text-center text-foreground">{entry.gf}</td>
                      <td className="py-3 px-4 text-center text-foreground">{entry.ga}</td>
                      <td className="py-3 px-4 text-center text-foreground font-semibold">{entry.gf - entry.ga}</td>
                    </>
                  )}
                  <td className="py-3 px-4 text-center font-bold text-primary">{entry.points}</td>
                  <td className="py-3 px-4 text-center text-foreground">{(entry.winRate * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-3">
          {data.map((entry) => (
            <div
              key={entry.playerId}
              className={`p-4 rounded-lg border border-border bg-white ${getBorderStyle(entry.rank)}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{getMedalEmoji(entry.rank)}</span>
                  <div>
                    <p className="font-bold text-foreground">{entry.playerName}</p>
                    <p className="text-xs text-muted-foreground">Rank #{entry.rank}</p>
                  </div>
                </div>
                <p className="text-lg font-bold text-primary">{entry.points} pts</p>
              </div>
              <div className="grid grid-cols-4 gap-2 text-xs">
                <div className="text-center">
                  <p className="text-muted-foreground">MP</p>
                  <p className="font-semibold text-foreground">
                    {mode === "normal" ? entry.matches : entry.wins + entry.losses}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground">W</p>
                  <p className="font-semibold text-green-600">{entry.wins}</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground">L</p>
                  <p className="font-semibold text-red-600">{entry.losses}</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground">WR</p>
                  <p className="font-semibold text-foreground">{(entry.winRate * 100).toFixed(0)}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
