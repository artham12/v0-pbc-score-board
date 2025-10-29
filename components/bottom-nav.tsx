"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutGrid, Trophy, Zap, Users, LogIn } from "lucide-react"

interface BottomNavProps {
  isAdmin?: boolean
  isSuperAdmin?: boolean
}

export function BottomNav({ isAdmin = false, isSuperAdmin = false }: BottomNavProps) {
  const pathname = usePathname()

  const publicLinks = [
    { href: "/standings", label: "Standings", icon: Trophy },
    { href: "/competitions", label: "Competitions", icon: Zap },
  ]

  const adminLinks = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutGrid },
    { href: "/admin/matches", label: "Matches", icon: Trophy },
    { href: "/admin/players", label: "Players", icon: Users },
    { href: "/admin/competitions", label: "Competitions", icon: Zap },
  ]

  const superAdminLinks = [
    { href: "/super-admin/dashboard", label: "Dashboard", icon: LayoutGrid },
    { href: "/super-admin/admin-codes", label: "Admin Codes", icon: LogIn },
    { href: "/super-admin/settings", label: "Settings", icon: Zap },
    { href: "/super-admin/audit-logs", label: "Audit Logs", icon: Users },
  ]

  let links = publicLinks
  if (isSuperAdmin) {
    links = superAdminLinks
  } else if (isAdmin) {
    links = adminLinks
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-around items-center">
          {links.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href || pathname.startsWith(link.href + "/")
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex-1 py-4 px-2 text-center transition-colors flex flex-col items-center gap-1 ${
                  isActive ? "text-primary border-t-2 border-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs font-medium">{link.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
