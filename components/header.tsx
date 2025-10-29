"use client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { Moon, Sun } from "lucide-react"

interface HeaderProps {
  title?: string
  showLogout?: boolean
  isAdmin?: boolean
}

export function Header({ title, showLogout = false, isAdmin = false }: HeaderProps) {
  const router = useRouter()
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isDarkMode = document.documentElement.classList.contains("dark")
    setIsDark(isDarkMode)
  }, [])

  const handleLogout = () => {
    if (isAdmin) {
      localStorage.removeItem("admin")
    } else {
      localStorage.removeItem("user")
    }
    router.push("/")
  }

  const toggleTheme = () => {
    if (!mounted) return
    const html = document.documentElement
    html.classList.toggle("dark")
    setIsDark(!isDark)
    localStorage.setItem("theme", isDark ? "light" : "dark")
  }

  return (
    <header className="border-b border-border bg-card shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex-1" />
          <Link href={isAdmin ? "/admin/dashboard" : "/"} className="flex items-center gap-2 justify-center">
            <h1 className="text-2xl font-bold text-primary">PBC Score Board</h1>
          </Link>
          <div className="flex-1 flex justify-end items-center gap-2">
            {mounted && (
              <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full">
                {isDark ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-slate-600" />}
              </Button>
            )}
            {showLogout && (
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
