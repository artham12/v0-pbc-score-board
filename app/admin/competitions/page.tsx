"use client"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function AdminCompetitionsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted pb-20 md:pb-0">
      <Header title="Manage Competitions" showLogout={true} isAdmin={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Manage Competitions</h2>
            <p className="text-muted-foreground">Create and manage tournaments</p>
          </div>
          <Button className="bg-accent hover:bg-accent/90">Create Competition</Button>
        </div>

        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle>Competitions</CardTitle>
            <CardDescription>No competitions yet</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-center py-8">Create your first competition to get started</p>
          </CardContent>
        </Card>
      </div>

      <BottomNav isAdmin={true} />
    </main>
  )
}
