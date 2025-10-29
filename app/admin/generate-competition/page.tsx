"use client"
import { useState } from "react"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockPlayers } from "@/lib/mock-data"
import { generateCompetitionMatches, calculateCompetitionStandings } from "@/lib/business-logic"
import type { Match } from "@/lib/types"

export default function GenerateCompetitionPage() {
  const [generatedMatches, setGeneratedMatches] = useState<Match[] | null>(null)
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>([])

  const handleSelectPlayer = (playerId: string) => {
    setSelectedPlayers((prev) => (prev.includes(playerId) ? prev.filter((id) => id !== playerId) : [...prev, playerId]))
  }

  const handleGenerateMatches = () => {
    if (selectedPlayers.length !== 8) {
      alert("Please select exactly 8 players for the competition")
      return
    }

    const selected = mockPlayers.filter((p) => selectedPlayers.includes(p.id))
    const matches = generateCompetitionMatches(selected)
    setGeneratedMatches(matches)
  }

  const standings = generatedMatches ? calculateCompetitionStandings(mockPlayers, generatedMatches) : []

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted pb-20 md:pb-0">
      <Header title="Generate Competition" showLogout={true} isAdmin={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Generate Competition</h2>
          <p className="text-muted-foreground">Create a 2v2 competition with 8 players</p>
        </div>

        {/* Player Selection */}
        <Card className="border-border shadow-lg mb-8">
          <CardHeader>
            <CardTitle>Select Players</CardTitle>
            <CardDescription>Choose exactly 8 players for the competition ({selectedPlayers.length}/8)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {mockPlayers.map((player) => (
                <button
                  key={player.id}
                  onClick={() => handleSelectPlayer(player.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedPlayers.includes(player.id)
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <p className="font-semibold text-foreground">{player.name}</p>
                  <p className="text-xs text-muted-foreground">{player.stats.points} points</p>
                </button>
              ))}
            </div>

            <Button
              onClick={handleGenerateMatches}
              disabled={selectedPlayers.length !== 8}
              className="w-full bg-accent hover:bg-accent/90 disabled:opacity-50"
            >
              Generate Matches
            </Button>
          </CardContent>
        </Card>

        {/* Generated Matches */}
        {generatedMatches && (
          <>
            <Card className="border-border shadow-lg mb-8">
              <CardHeader>
                <CardTitle>Generated Matches</CardTitle>
                <CardDescription>Total: {generatedMatches.length} matches</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {generatedMatches.map((match, index) => (
                    <div key={match.id} className="p-4 border border-border rounded-lg">
                      <p className="text-sm font-semibold text-muted-foreground mb-3">Match {index + 1}</p>
                      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground mb-2">Team 1</p>
                          <div className="flex flex-wrap gap-2">
                            {match.team1.players.map((p) => (
                              <Badge key={p.id} variant="outline">
                                {p.name}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="text-muted-foreground font-semibold">vs</div>
                        <div className="flex-1 text-right">
                          <p className="text-sm text-muted-foreground mb-2">Team 2</p>
                          <div className="flex flex-wrap gap-2 justify-end">
                            {match.team2.players.map((p) => (
                              <Badge key={p.id} variant="outline">
                                {p.name}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Standings Preview */}
            <Card className="border-border shadow-lg">
              <CardHeader>
                <CardTitle>Competition Standings Preview</CardTitle>
                <CardDescription>Projected standings based on generated matches</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Rank</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Player</th>
                        <th className="text-center py-3 px-4 font-semibold text-foreground">Wins</th>
                        <th className="text-center py-3 px-4 font-semibold text-foreground">Losses</th>
                        <th className="text-right py-3 px-4 font-semibold text-primary">Points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {standings.map((standing) => (
                        <tr key={standing.playerId} className="border-b border-border hover:bg-muted/50">
                          <td className="py-3 px-4">
                            <span className="text-lg font-bold text-primary">#{standing.rank}</span>
                          </td>
                          <td className="py-3 px-4 font-medium text-foreground">{standing.playerName}</td>
                          <td className="py-3 px-4 text-center text-secondary font-semibold">{standing.wins}</td>
                          <td className="py-3 px-4 text-center text-muted-foreground">{standing.losses}</td>
                          <td className="py-3 px-4 text-right font-bold text-primary">{standing.points}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      <BottomNav isAdmin={true} />
    </main>
  )
}
