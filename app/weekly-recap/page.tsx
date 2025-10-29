"use client"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent } from "@/components/ui/card"
import { mockPlayers, mockMatches } from "@/lib/mock-data"
import { getWeeklyTopPerformers } from "@/lib/business-logic"

export default function WeeklyRecapPage() {
  const topPerformers = getWeeklyTopPerformers(mockPlayers, mockMatches, 5)

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted pb-20 md:pb-0">
      <Header title="Weekly Recap" showLogout={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Weekly Recap</h2>
          <p className="text-muted-foreground">Top performers from the past 7 days</p>
        </div>

        {topPerformers.length === 0 ? (
          <Card className="border-border shadow-lg">
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground py-8">No matches this week</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {topPerformers.map((performer, index) => (
              <Card key={performer.playerId} className="border-border shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl font-bold text-primary">
                        {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`}
                      </div>
                      <div>
                        <p className="font-semibold text-lg text-foreground">{performer.playerName}</p>
                        <p className="text-sm text-muted-foreground">{performer.matchesPlayed} matches played</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-primary mb-1">{performer.points}</div>
                      <p className="text-sm text-secondary font-semibold">{performer.wins} wins</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </main>
  )
}
