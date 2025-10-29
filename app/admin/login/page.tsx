"use client"
import { useState } from "react"
import type React from "react"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const SUPER_ADMIN_CREDENTIALS = {
  username: "admin",
  password: "admin",
  secret: "PBC2025",
}

const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "admin123",
  secret: "PBC2025",
}

export default function AdminLoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [secret, setSecret] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const isSuperAdmin =
      username === SUPER_ADMIN_CREDENTIALS.username &&
      password === SUPER_ADMIN_CREDENTIALS.password &&
      secret === SUPER_ADMIN_CREDENTIALS.secret

    const isAdmin =
      username === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password &&
      secret === ADMIN_CREDENTIALS.secret

    if (isSuperAdmin || isAdmin) {
      setTimeout(() => {
        localStorage.setItem(
          "admin",
          JSON.stringify({
            username,
            role: isSuperAdmin ? "super_admin" : "admin",
          }),
        )
        router.push("/admin/dashboard")
      }, 500)
    } else {
      setError("Invalid credentials. Please check your username, password, and secret code.")
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-6">
            <h1 className="text-3xl font-bold text-primary">PBC Score Board</h1>
          </Link>
          <h2 className="text-2xl font-bold text-foreground">Admin Login</h2>
          <p className="text-sm text-muted-foreground mt-2">Restricted access for administrators</p>
        </div>

        {/* Login Card */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle>Admin Access</CardTitle>
            <CardDescription>Enter your admin credentials</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg text-sm text-destructive">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="secret">Secret Code</Label>
                <Input
                  id="secret"
                  type="password"
                  placeholder="••••••••"
                  value={secret}
                  onChange={(e) => setSecret(e.target.value)}
                  disabled={loading}
                />
              </div>

              <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={loading}>
                {loading ? "Verifying..." : "Access Admin Panel"}
              </Button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-xs text-muted-foreground text-center mb-3">Demo Credentials:</p>
              <div className="bg-muted/50 rounded-lg p-3 text-xs space-y-1 mb-4">
                <p>
                  <span className="font-semibold">Super Admin:</span> admin / admin / PBC2025
                </p>
                <p>
                  <span className="font-semibold">Admin:</span> admin / admin123 / PBC2025
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground text-center mb-4">Are you a player?</p>
              <Link href="/login">
                <Button variant="outline" className="w-full bg-transparent">
                  Player Login
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-muted-foreground">
          <Link href="/" className="text-primary hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
