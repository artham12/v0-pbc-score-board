"use client"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { LeaderboardTable } from "@/components/leaderboard-table"
import { mockPlayers, mockCompetitions } from "@/lib/mock-data"

export default function StandingsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted pb-20 md:pb-0">
      <Header title="Standings" showLogout={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Leaderboard</h2>
          <p className="text-muted-foreground">Current player rankings and points</p>
        </div>

        <LeaderboardTable players={mockPlayers} competitions={mockCompetitions} />
      </div>

      <BottomNav />
    </main>
  )
}
