"use client"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockMatches } from "@/lib/mock-data"

export default function MatchesPage() {
  const sortedMatches = [...mockMatches].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted pb-20 md:pb-0">
      <Header title="Matches" showLogout={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Match Results</h2>
          <p className="text-muted-foreground">Recent match history and scores</p>
        </div>

        <div className="space-y-4">
          {sortedMatches.map((match) => (
            <Card key={match.id} className="border-border shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  {/* Team 1 */}
                  <div className="flex-1 text-center">
                    <div className="mb-2">
                      <p className="text-sm text-muted-foreground mb-1">Team 1</p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {match.team1.players.map((player) => (
                          <Badge key={player.id} variant="outline">
                            {player.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Score */}
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary">{match.score1}</div>
                      <p className="text-xs text-muted-foreground mt-1">{new Date(match.date).toLocaleDateString()}</p>
                    </div>
                    <div className="text-muted-foreground font-semibold">vs</div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-accent">{match.score2}</div>
                      <Badge className="mt-1 bg-secondary text-secondary-foreground">
                        {match.mode === "normal" ? "Normal" : "Competition"}
                      </Badge>
                    </div>
                  </div>

                  {/* Team 2 */}
                  <div className="flex-1 text-center">
                    <div className="mb-2">
                      <p className="text-sm text-muted-foreground mb-1">Team 2</p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {match.team2.players.map((player) => (
                          <Badge key={player.id} variant="outline">
                            {player.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <BottomNav />
    </main>
  )
}
