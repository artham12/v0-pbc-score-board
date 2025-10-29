// Authentication utilities for Admin and Super Admin roles

export interface AdminSession {
  id: string
  role: "admin" | "super_admin"
  code?: string
  username?: string
  createdAt: Date
}

// Admin login with secret code
export const adminLogin = (code: string): AdminSession | null => {
  // Mock admin codes - in production, verify against database
  const validCodes: Record<string, string> = {
    ADMIN2025: "admin",
    SUPER2025: "super_admin",
  }

  const role = validCodes[code]
  if (!role) return null

  const session: AdminSession = {
    id: Math.random().toString(36).substr(2, 9),
    role: role as "admin" | "super_admin",
    code,
    createdAt: new Date(),
  }

  localStorage.setItem("adminSession", JSON.stringify(session))
  return session
}

// Super Admin login with credentials
export const superAdminLogin = (username: string, password: string, secretKey: string): AdminSession | null => {
  // Mock credentials - in production, verify against Supabase
  const validUsername = "admin"
  const validPassword = "admin"
  const validSecretKey = "PBC2025"

  if (username !== validUsername || password !== validPassword || secretKey !== validSecretKey) {
    return null
  }

  const session: AdminSession = {
    id: Math.random().toString(36).substr(2, 9),
    role: "super_admin",
    username,
    createdAt: new Date(),
  }

  localStorage.setItem("adminSession", JSON.stringify(session))
  return session
}

// Get current admin session
export const getAdminSession = (): AdminSession | null => {
  if (typeof window === "undefined") return null
  const session = localStorage.getItem("adminSession")
  return session ? JSON.parse(session) : null
}

// Check if user is admin or super admin
export const isAdmin = (): boolean => {
  const session = getAdminSession()
  return session?.role === "admin" || session?.role === "super_admin"
}

// Check if user is super admin
export const isSuperAdmin = (): boolean => {
  const session = getAdminSession()
  return session?.role === "super_admin"
}

// Logout
export const adminLogout = (): void => {
  localStorage.removeItem("adminSession")
}
