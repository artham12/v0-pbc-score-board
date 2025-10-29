"use client"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockPlayers } from "@/lib/mock-data"
import Link from "next/link"

export default function PlayersPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted pb-20 md:pb-0">
      <Header title="Players" showLogout={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Players</h2>
          <p className="text-muted-foreground">Browse all club members and their statistics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockPlayers.map((player) => (
            <Link key={player.id} href={`/players/${player.id}`}>
              <Card className="border-border shadow-md hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{player.name}</CardTitle>
                      <CardDescription className="text-xs">{player.email}</CardDescription>
                    </div>
                    <div className="text-2xl font-bold text-primary">#{player.stats.rank}</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Total Matches</span>
                      <span className="font-semibold text-foreground">{player.stats.totalMatches}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Wins</span>
                      <span className="font-semibold text-secondary">{player.stats.wins}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Losses</span>
                      <span className="font-semibold text-muted-foreground">{player.stats.losses}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Win Rate</span>
                      <span className="font-semibold text-foreground">{(player.stats.winRate * 100).toFixed(1)}%</span>
                    </div>
                    <div className="pt-3 border-t border-border flex justify-between items-center">
                      <span className="text-sm font-semibold text-muted-foreground">Points</span>
                      <span className="text-lg font-bold text-primary">{player.stats.points}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <BottomNav />
    </main>
  )
}
