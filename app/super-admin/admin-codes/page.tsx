"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Trash2, Copy, Plus } from "lucide-react"

interface AdminCode {
  id: string
  code: string
  role: "admin" | "super_admin"
  isActive: boolean
  expiresAt: string
  createdAt: string
}

export default function AdminCodesPage() {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [codes, setCodes] = useState<AdminCode[]>([
    {
      id: "1",
      code: "ADMIN2025",
      role: "admin",
      isActive: true,
      expiresAt: "2025-12-31",
      createdAt: "2025-01-01",
    },
    {
      id: "2",
      code: "SUPER2025",
      role: "super_admin",
      isActive: true,
      expiresAt: "2025-12-31",
      createdAt: "2025-01-01",
    },
  ])
  const [newCode, setNewCode] = useState("")
  const [selectedRole, setSelectedRole] = useState<"admin" | "super_admin">("admin")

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

  const generateCode = () => {
    const code = `${selectedRole.toUpperCase()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    const newAdminCode: AdminCode = {
      id: Math.random().toString(36).substr(2, 9),
      code,
      role: selectedRole,
      isActive: true,
      expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      createdAt: new Date().toISOString().split("T")[0],
    }
    setCodes([...codes, newAdminCode])
    setNewCode("")
  }

  const deleteCode = (id: string) => {
    setCodes(codes.filter((c) => c.id !== id))
  }

  const toggleCode = (id: string) => {
    setCodes(codes.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c)))
  }

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-20">
      <Header title="Admin Code Management" showLogout={true} isAdmin={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Admin Code Management</h2>
          <p className="text-slate-400">Create and manage admin access codes</p>
        </div>

        {/* Generate New Code */}
        <Card className="border-slate-700 bg-slate-800/50 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="text-white">Generate New Admin Code</CardTitle>
            <CardDescription className="text-slate-400">Create a new access code for admins</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="role" className="text-slate-200">
                  Admin Role
                </Label>
                <select
                  id="role"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as "admin" | "super_admin")}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white"
                >
                  <option value="admin">Regular Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>
              <Button onClick={generateCode} className="w-full bg-accent hover:bg-accent/90 text-slate-900">
                <Plus className="h-4 w-4 mr-2" />
                Generate Code
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Active Codes */}
        <Card className="border-slate-700 bg-slate-800/50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-white">Active Admin Codes</CardTitle>
            <CardDescription className="text-slate-400">Manage existing access codes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {codes.map((code) => (
                <div
                  key={code.id}
                  className="flex items-center justify-between p-4 border border-slate-700 rounded-lg bg-slate-700/20"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <code className="font-mono text-accent font-semibold">{code.code}</code>
                      <button onClick={() => copyToClipboard(code.code)} className="p-1 hover:bg-slate-600 rounded">
                        <Copy className="h-4 w-4 text-slate-400" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-400">
                      {code.role === "admin" ? "Regular Admin" : "Super Admin"} • Expires: {code.expiresAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleCode(code.id)}
                      className={`${code.isActive ? "bg-green-500/20 border-green-500/50" : "bg-red-500/20 border-red-500/50"}`}
                    >
                      {code.isActive ? "Active" : "Inactive"}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => deleteCode(code.id)}
                      className="border-red-500/50 hover:bg-red-500/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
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
