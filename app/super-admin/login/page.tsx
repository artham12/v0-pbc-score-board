"use client"
import { useState } from "react"
import type React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SuperAdminLoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [secretKey, setSecretKey] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const isValid = username === "admin" && password === "admin" && secretKey === "PBC2025"

    if (isValid) {
      setTimeout(() => {
        localStorage.setItem(
          "adminSession",
          JSON.stringify({
            id: Math.random().toString(36).substr(2, 9),
            role: "super_admin",
            username,
            createdAt: new Date(),
          }),
        )
        router.push("/super-admin/dashboard")
      }, 500)
    } else {
      setError("Invalid credentials. Please check your username, password, and secret key.")
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-6">
            <h1 className="text-3xl font-bold text-accent">PBC Score Board</h1>
          </Link>
          <h2 className="text-2xl font-bold text-white">Super Admin Console</h2>
          <p className="text-sm text-slate-400 mt-2">System administrator access</p>
        </div>

        <Card className="border-accent/30 shadow-2xl bg-slate-800/50 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-accent">Super Admin Access</CardTitle>
            <CardDescription className="text-slate-400">Enter your super admin credentials</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-sm text-red-400">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="username" className="text-slate-200">
                  Username
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={loading}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-200">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="secretKey" className="text-slate-200">
                  Secret Key
                </Label>
                <Input
                  id="secretKey"
                  type="password"
                  placeholder="••••••••"
                  value={secretKey}
                  onChange={(e) => setSecretKey(e.target.value)}
                  disabled={loading}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-slate-900 font-semibold"
                disabled={loading}
              >
                {loading ? "Verifying..." : "Access Super Admin Panel"}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-slate-700">
              <p className="text-xs text-slate-400 text-center mb-3">Demo Credentials:</p>
              <div className="bg-slate-700/30 rounded-lg p-3 text-xs space-y-1 text-slate-300">
                <p>
                  <span className="font-semibold text-accent">Username:</span> admin
                </p>
                <p>
                  <span className="font-semibold text-accent">Password:</span> admin
                </p>
                <p>
                  <span className="font-semibold text-accent">Secret Key:</span> PBC2025
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-700">
              <p className="text-sm text-slate-400 text-center mb-4">Regular Admin?</p>
              <Link href="/admin/login">
                <Button
                  variant="outline"
                  className="w-full bg-transparent border-slate-600 text-slate-300 hover:bg-slate-700/50"
                >
                  Admin Login
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6 text-sm text-slate-400">
          <Link href="/" className="text-accent hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
