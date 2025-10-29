"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockPlayers, mockMatches, mockCompetitions } from "@/lib/mock-data"
import Link from "next/link"
import { AlertCircle, Users, Settings, FileText, Key } from "lucide-react"

export default function SuperAdminDashboardPage() {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    const session = localStorage.getItem("adminSession")
    if (!session) {
      router.push("/super-admin/login")
      return
    }
    const parsed = JSON.parse(session)
    if (parsed.role !== "super_admin") {
      router.push("/unauthorized")
      return
    }
    setIsAuthorized(true)
  }, [router])

  if (!isAuthorized) return null

  const totalPlayers = mockPlayers.length
  const totalMatches = mockMatches.length
  const totalCompetitions = mockCompetitions.length

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-20">
      <Header title="Super Admin Console" showLogout={true} isAdmin={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Super Admin Console</h2>
          <p className="text-slate-400">System configuration and oversight</p>
        </div>

        {/* Alert Banner */}
        <Card className="border-accent/30 bg-accent/10 mb-8 shadow-lg">
          <CardContent className="pt-6 flex items-start gap-4">
            <AlertCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-white">System Status: Operational</p>
              <p className="text-sm text-slate-300">All systems running normally. No alerts.</p>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-slate-700 bg-slate-800/50 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400">Total Players</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-primary mb-2">{totalPlayers}</div>
              <p className="text-xs text-slate-400">Active members</p>
            </CardContent>
          </Card>

          <Card className="border-slate-700 bg-slate-800/50 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400">Total Matches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-accent mb-2">{totalMatches}</div>
              <p className="text-xs text-slate-400">Recorded matches</p>
            </CardContent>
          </Card>

          <Card className="border-slate-700 bg-slate-800/50 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400">Competitions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-secondary mb-2">{totalCompetitions}</div>
              <p className="text-xs text-slate-400">Total tournaments</p>
            </CardContent>
          </Card>

          <Card className="border-slate-700 bg-slate-800/50 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400">Admin Codes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-accent mb-2">2</div>
              <p className="text-xs text-slate-400">Active codes</p>
            </CardContent>
          </Card>
        </div>

        {/* Management Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Admin Management */}
          <Card className="border-slate-700 bg-slate-800/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <Key className="h-5 w-5" />
                Admin Code Management
              </CardTitle>
              <CardDescription className="text-slate-400">Create and manage admin access codes</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-300 mb-4">
                Generate new admin codes, set expiration dates, and manage access permissions.
              </p>
              <Link href="/super-admin/admin-codes">
                <Button className="w-full bg-accent hover:bg-accent/90 text-slate-900">Manage Admin Codes</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Global Settings */}
          <Card className="border-slate-700 bg-slate-800/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <Settings className="h-5 w-5" />
                Global Settings
              </CardTitle>
              <CardDescription className="text-slate-400">Configure system-wide settings</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-300 mb-4">
                Manage logo, colors, scoring rules, and weekly reset schedules.
              </p>
              <Link href="/super-admin/settings">
                <Button className="w-full bg-accent hover:bg-accent/90 text-slate-900">Edit Settings</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Audit Logs */}
          <Card className="border-slate-700 bg-slate-800/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <FileText className="h-5 w-5" />
                Audit Logs
              </CardTitle>
              <CardDescription className="text-slate-400">View system activity and admin actions</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-300 mb-4">
                Track all admin activities, login times, and data modifications.
              </p>
              <Link href="/super-admin/audit-logs">
                <Button className="w-full bg-accent hover:bg-accent/90 text-slate-900">View Audit Logs</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Leaderboard Reset */}
          <Card className="border-slate-700 bg-slate-800/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <Users className="h-5 w-5" />
                Leaderboard Management
              </CardTitle>
              <CardDescription className="text-slate-400">Reset and recalculate standings</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-300 mb-4">
                Reset leaderboards, recalculate statistics, and manage seasons.
              </p>
              <Button className="w-full bg-accent hover:bg-accent/90 text-slate-900">Manage Leaderboards</Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="border-slate-700 bg-slate-800/50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-white">Recent System Activity</CardTitle>
            <CardDescription className="text-slate-400">Latest admin actions and events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-slate-700 rounded-lg bg-slate-700/20">
                <div>
                  <p className="font-semibold text-white">Admin Login</p>
                  <p className="text-xs text-slate-400">admin@pbc.local</p>
                </div>
                <p className="text-xs text-slate-400">2 hours ago</p>
              </div>
              <div className="flex items-center justify-between p-3 border border-slate-700 rounded-lg bg-slate-700/20">
                <div>
                  <p className="font-semibold text-white">Match Created</p>
                  <p className="text-xs text-slate-400">Normal Mode - 2 players</p>
                </div>
                <p className="text-xs text-slate-400">5 hours ago</p>
              </div>
              <div className="flex items-center justify-between p-3 border border-slate-700 rounded-lg bg-slate-700/20">
                <div>
                  <p className="font-semibold text-white">Player Photo Uploaded</p>
                  <p className="text-xs text-slate-400">Rudi Hartono</p>
                </div>
                <p className="text-xs text-slate-400">1 day ago</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNav isAdmin={true} isSuperAdmin={true} />
    </main>
  )
}
