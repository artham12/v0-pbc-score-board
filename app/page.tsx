"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TopWinnersSlider } from "@/components/top-winners-slider"
import { BottomNav } from "@/components/bottom-nav"
import { mockPlayers } from "@/lib/mock-data"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted pb-24">
      {/* Hero Section with Badminton Background */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('/badminton-court-with-shuttlecock.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-accent/30 to-secondary/40" />

        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-foreground text-balance">
            Welcome to PBC Score Board
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-balance">
            Track your badminton matches, climb the leaderboard, and compete with your club members in epic tournaments.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/standings">
              <Button className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">View Leaderboard</Button>
            </Link>
            <Link href="/competitions">
              <Button variant="outline" className="text-lg px-8 py-6 bg-transparent">
                Browse Competitions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Top Winners Slider */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <TopWinnersSlider players={mockPlayers} />
      </section>

      {/* Quick Links */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Link href="/standings">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <CardTitle className="text-primary">Standings</CardTitle>
                <CardDescription>View the leaderboard</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Check player rankings and points</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/competitions">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <CardTitle className="text-accent">Competitions</CardTitle>
                <CardDescription>Tournament mode</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">View organized tournaments</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/matches">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <CardTitle className="text-secondary">Matches</CardTitle>
                <CardDescription>Recent results</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">View all match history and scores</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/players">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <CardTitle className="text-primary">Players</CardTitle>
                <CardDescription>Player profiles</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">View player statistics and profiles</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Features */}
        <div className="bg-card rounded-lg border border-border p-8">
          <h3 className="text-2xl font-bold mb-6 text-foreground">Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold">1</span>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Normal Mode</h4>
                <p className="text-sm text-muted-foreground">Play casual matches and earn points</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <span className="text-accent font-bold">2</span>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Competition Mode</h4>
                <p className="text-sm text-muted-foreground">Compete in organized 2v2 tournaments</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-secondary font-bold">3</span>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Live Leaderboard</h4>
                <p className="text-sm text-muted-foreground">Real-time rankings and statistics</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold">4</span>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Weekly Recaps</h4>
                <p className="text-sm text-muted-foreground">Top performers and match highlights</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <BottomNav />
    </main>
  )
}
