"use client"
import { useState } from "react"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockCompetitions } from "@/lib/mock-data"
import type { Competition } from "@/lib/types"

export default function CompetitionsPage() {
  const [selectedCompetition, setSelectedCompetition] = useState<Competition | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-100 text-blue-800"
      case "ongoing":
        return "bg-accent/20 text-accent"
      case "completed":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted pb-20 md:pb-0">
      <Header title="Competitions" showLogout={false} isAdmin={false} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Competition Mode</h2>
          <p className="text-muted-foreground">View and track 2v2 badminton competitions</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Competitions List */}
          <div className="lg:col-span-1">
            <Card className="border-border shadow-lg">
              <CardHeader>
                <CardTitle>All Competitions</CardTitle>
                <CardDescription>{mockCompetitions.length} competitions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockCompetitions.map((comp) => (
                    <button
                      key={comp.id}
                      onClick={() => setSelectedCompetition(comp)}
                      className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                        selectedCompetition?.id === comp.id
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <p className="font-semibold text-foreground mb-2">{comp.name}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {new Date(comp.date).toLocaleDateString()}
                        </span>
                        <Badge className={getStatusColor(comp.status)}>{comp.status}</Badge>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Competition Details */}
          <div className="lg:col-span-2">
            {selectedCompetition ? (
              <>
                {/* Competition Header */}
                <Card className="border-border shadow-lg mb-6">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-2xl">{selectedCompetition.name}</CardTitle>
                        <CardDescription>
                          {new Date(selectedCompetition.date).toLocaleDateString("en-US", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </CardDescription>
                      </div>
                      <Badge className={`${getStatusColor(selectedCompetition.status)} text-lg px-4 py-2`}>
                        {selectedCompetition.status.toUpperCase()}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>

                {/* Standings */}
                <Card className="border-border shadow-lg mb-6">
                  <CardHeader>
                    <CardTitle>Standings</CardTitle>
                    <CardDescription>{selectedCompetition.standings.length} players</CardDescription>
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
                          {selectedCompetition.standings.map((standing) => (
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

                {/* Matches */}
                <Card className="border-border shadow-lg">
                  <CardHeader>
                    <CardTitle>Matches</CardTitle>
                    <CardDescription>{selectedCompetition.matches.length} matches</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {selectedCompetition.matches.map((match, index) => (
                        <div key={match.id} className="p-4 border border-border rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-sm font-semibold text-muted-foreground">Match {index + 1}</p>
                            <Badge variant={match.status === "completed" ? "default" : "outline"}>{match.status}</Badge>
                          </div>

                          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                            {/* Team 1 */}
                            <div className="flex-1">
                              <p className="text-xs text-muted-foreground mb-2 font-semibold">TEAM 1</p>
                              <div className="space-y-1">
                                {match.team1.players.map((p) => (
                                  <p key={p.id} className="text-sm text-foreground">
                                    {p.name}
                                  </p>
                                ))}
                              </div>
                            </div>

                            {/* Score */}
                            <div className="text-center">
                              <div className="text-3xl font-bold text-primary mb-2">
                                {match.score1} - {match.score2}
                              </div>
                              {match.winner && (
                                <Badge className="bg-secondary text-white">
                                  {match.winner === "team1" ? "Team 1 Won" : "Team 2 Won"}
                                </Badge>
                              )}
                            </div>

                            {/* Team 2 */}
                            <div className="flex-1 text-right">
                              <p className="text-xs text-muted-foreground mb-2 font-semibold">TEAM 2</p>
                              <div className="space-y-1">
                                {match.team2.players.map((p) => (
                                  <p key={p.id} className="text-sm text-foreground">
                                    {p.name}
                                  </p>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="border-border shadow-lg">
                <CardContent className="py-12">
                  <p className="text-center text-muted-foreground">Select a competition to view details</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      <BottomNav isAdmin={false} />
    </main>
  )
}
