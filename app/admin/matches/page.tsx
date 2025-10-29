"use client"
import { useState } from "react"
import type React from "react"

import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { mockMatches, mockPlayers } from "@/lib/mock-data"

export default function AdminMatchesPage() {
  const [matches, setMatches] = useState(mockMatches)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    team1Player1: "",
    team1Player2: "",
    team2Player1: "",
    team2Player2: "",
    score1: "",
    score2: "",
    mode: "normal",
  })

  const handleAddMatch = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock add match
    setShowForm(false)
    setFormData({
      team1Player1: "",
      team1Player2: "",
      team2Player1: "",
      team2Player2: "",
      score1: "",
      score2: "",
      mode: "normal",
    })
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted pb-20 md:pb-0">
      <Header title="Manage Matches" showLogout={true} isAdmin={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Manage Matches</h2>
            <p className="text-muted-foreground">Create and manage match records</p>
          </div>
          <Button className="bg-accent hover:bg-accent/90" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "Create Match"}
          </Button>
        </div>

        {/* Create Match Form */}
        {showForm && (
          <Card className="border-border shadow-lg mb-8">
            <CardHeader>
              <CardTitle>Create New Match</CardTitle>
              <CardDescription>Add a new match result</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddMatch} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Team 1 */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Team 1</h3>
                    <div>
                      <Label htmlFor="team1Player1">Player 1</Label>
                      <select
                        id="team1Player1"
                        className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                        value={formData.team1Player1}
                        onChange={(e) => setFormData({ ...formData, team1Player1: e.target.value })}
                      >
                        <option value="">Select player</option>
                        {mockPlayers.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="team1Player2">Player 2</Label>
                      <select
                        id="team1Player2"
                        className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                        value={formData.team1Player2}
                        onChange={(e) => setFormData({ ...formData, team1Player2: e.target.value })}
                      >
                        <option value="">Select player</option>
                        {mockPlayers.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Team 2 */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Team 2</h3>
                    <div>
                      <Label htmlFor="team2Player1">Player 1</Label>
                      <select
                        id="team2Player1"
                        className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                        value={formData.team2Player1}
                        onChange={(e) => setFormData({ ...formData, team2Player1: e.target.value })}
                      >
                        <option value="">Select player</option>
                        {mockPlayers.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="team2Player2">Player 2</Label>
                      <select
                        id="team2Player2"
                        className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                        value={formData.team2Player2}
                        onChange={(e) => setFormData({ ...formData, team2Player2: e.target.value })}
                      >
                        <option value="">Select player</option>
                        {mockPlayers.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Scores */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="score1">Team 1 Score</Label>
                    <Input
                      id="score1"
                      type="number"
                      min="0"
                      max="30"
                      value={formData.score1}
                      onChange={(e) => setFormData({ ...formData, score1: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="score2">Team 2 Score</Label>
                    <Input
                      id="score2"
                      type="number"
                      min="0"
                      max="30"
                      value={formData.score2}
                      onChange={(e) => setFormData({ ...formData, score2: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="mode">Mode</Label>
                    <select
                      id="mode"
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                      value={formData.mode}
                      onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                    >
                      <option value="normal">Normal</option>
                      <option value="competition">Competition</option>
                    </select>
                  </div>
                </div>

                <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
                  Create Match
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Matches List */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle>All Matches</CardTitle>
            <CardDescription>Total: {matches.length} matches</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {matches.map((match) => (
                <div
                  key={match.id}
                  className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1 mb-4 md:mb-0">
                    <p className="font-semibold text-foreground">{match.team1.players.map((p) => p.name).join(", ")}</p>
                    <p className="text-sm text-muted-foreground">vs</p>
                    <p className="font-semibold text-foreground">{match.team2.players.map((p) => p.name).join(", ")}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">
                        {match.score1} - {match.score2}
                      </p>
                      <Badge className="mt-2 bg-secondary text-secondary-foreground">{match.mode}</Badge>
                    </div>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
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
