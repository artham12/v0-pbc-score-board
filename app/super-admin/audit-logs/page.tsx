"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AuditLog {
  id: string
  adminId: string
  adminName: string
  action: string
  targetTable: string
  timestamp: string
}

export default function AuditLogsPage() {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [logs, setLogs] = useState<AuditLog[]>([
    {
      id: "1",
      adminId: "admin1",
      adminName: "Admin User",
      action: "Created match between Player A and Player B",
      targetTable: "matches",
      timestamp: "2025-01-15 14:30:00",
    },
    {
      id: "2",
      adminId: "admin1",
      adminName: "Admin User",
      action: "Updated player photo for Rudi Hartono",
      targetTable: "players",
      timestamp: "2025-01-15 13:15:00",
    },
    {
      id: "3",
      adminId: "super1",
      adminName: "Super Admin",
      action: "Generated new admin code",
      targetTable: "admin_codes",
      timestamp: "2025-01-15 10:00:00",
    },
    {
      id: "4",
      adminId: "admin1",
      adminName: "Admin User",
      action: "Recorded match result: Team A won 21-15",
      targetTable: "matches",
      timestamp: "2025-01-14 18:45:00",
    },
  ])
  const [searchTerm, setSearchTerm] = useState("")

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

  const filteredLogs = logs.filter(
    (log) =>
      log.adminName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.targetTable.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const exportLogs = () => {
    const csv = [
      ["ID", "Admin", "Action", "Table", "Timestamp"],
      ...logs.map((log) => [log.id, log.adminName, log.action, log.targetTable, log.timestamp]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `audit-logs-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-20">
      <Header title="Audit Logs" showLogout={true} isAdmin={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Audit Logs</h2>
            <p className="text-slate-400">Track all system activities and admin actions</p>
          </div>
          <Button onClick={exportLogs} className="bg-accent hover:bg-accent/90 text-slate-900">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>

        {/* Search */}
        <Card className="border-slate-700 bg-slate-800/50 shadow-lg mb-6">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <Label htmlFor="search" className="text-slate-200">
                Search Logs
              </Label>
              <Input
                id="search"
                placeholder="Search by admin name, action, or table..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500"
              />
            </div>
          </CardContent>
        </Card>

        {/* Logs Table */}
        <Card className="border-slate-700 bg-slate-800/50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-white">Activity Log</CardTitle>
            <CardDescription className="text-slate-400">Showing {filteredLogs.length} entries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-start justify-between p-4 border border-slate-700 rounded-lg bg-slate-700/20"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-white">{log.action}</p>
                    <div className="flex gap-4 mt-2 text-xs text-slate-400">
                      <span>Admin: {log.adminName}</span>
                      <span>Table: {log.targetTable}</span>
                      <span>{log.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNav isAdmin={true} isSuperAdmin={true} />
    </main>
  )
}
