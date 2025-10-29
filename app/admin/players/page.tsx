"use client"
import { useState } from "react"
import type React from "react"

import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { mockPlayers } from "@/lib/mock-data"

export default function AdminPlayersPage() {
  const [players, setPlayers] = useState(mockPlayers)
  const [showForm, setShowForm] = useState(false)
  const [editingPlayerId, setEditingPlayerId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    photoUrl: "",
  })

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email) {
      setShowForm(false)
      setFormData({ name: "", email: "", photoUrl: "" })
    }
  }

  const handlePhotoUpload = (playerId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const photoUrl = event.target?.result as string
        setPlayers(players.map((p) => (p.id === playerId ? { ...p, photoUrl } : p)))
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted pb-20 md:pb-0">
      <Header title="Manage Players" showLogout={true} isAdmin={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Manage Players</h2>
            <p className="text-muted-foreground">Add and manage club members with photos</p>
          </div>
          <Button className="bg-accent hover:bg-accent/90" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "Add Player"}
          </Button>
        </div>

        {/* Add Player Form */}
        {showForm && (
          <Card className="border-border shadow-lg mb-8">
            <CardHeader>
              <CardTitle>Add New Player</CardTitle>
              <CardDescription>Register a new club member</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddPlayer} className="space-y-4">
                <div>
                  <Label htmlFor="name">Player Name</Label>
                  <Input
                    id="name"
                    placeholder="Full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
                  Add Player
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Players List with Photo Upload */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle>All Players</CardTitle>
            <CardDescription>Total: {players.length} members</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {players.map((player) => (
                <div
                  key={player.id}
                  className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  {/* Player Photo */}
                  <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {player.photoUrl ? (
                      <img
                        src={player.photoUrl || "/placeholder.svg"}
                        alt={player.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl text-muted-foreground">📷</span>
                    )}
                  </div>

                  {/* Player Info */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{player.name}</h3>
                    <p className="text-sm text-muted-foreground">{player.email}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {player.stats.totalMatches} matches • {player.stats.points} points
                    </p>
                  </div>

                  {/* Photo Upload */}
                  <div className="flex items-center gap-2">
                    <Label htmlFor={`photo-${player.id}`} className="cursor-pointer">
                      <Button variant="outline" size="sm" asChild>
                        <span>Upload Photo</span>
                      </Button>
                    </Label>
                    <input
                      id={`photo-${player.id}`}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handlePhotoUpload(player.id, e)}
                    />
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
