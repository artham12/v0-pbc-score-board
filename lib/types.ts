// User and Authentication Types
export interface User {
  id: string
  email: string
  name: string
  role: "user" | "admin" | "super_admin"
  createdAt: Date
}

// Player Types
export interface Player {
  id: string
  name: string
  email: string
  avatar?: string
  photoUrl?: string
  joinedAt: Date
  stats: PlayerStats
}

export interface PlayerStats {
  totalMatches: number
  wins: number
  losses: number
  points: number
  winRate: number
  rank: number
}

// Match Types
export interface Match {
  id: string
  date: Date
  mode: "normal" | "competition"
  team1: MatchTeam
  team2: MatchTeam
  winner: "team1" | "team2" | null
  score1: number
  score2: number
  status: "pending" | "ongoing" | "completed"
}

export interface MatchTeam {
  id: string
  players: Player[]
  score: number
}

// Competition Types
export interface Competition {
  id: string
  name: string
  date: Date
  status: "upcoming" | "ongoing" | "completed"
  matches: Match[]
  standings: CompetitionStanding[]
}

export interface CompetitionStanding {
  playerId: string
  playerName: string
  wins: number
  losses: number
  points: number
  rank: number
}

// Leaderboard Types
export interface LeaderboardEntry {
  rank: number
  playerId: string
  playerName: string
  points: number
  matches: number
  wins: number
  losses: number
  winRate: number
}
