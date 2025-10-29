// Weekly statistics utilities

export interface WeeklyStats {
  week: number
  year: number
  startDate: Date
  endDate: Date
  champion: {
    id: string
    name: string
    points: number
  } | null
}

export interface WeeklyLeaderboardEntry {
  rank: number
  playerId: string
  playerName: string
  points: number
  matches: number
  wins: number
  losses: number
  winRate: number
}

// Get current week number
export const getCurrentWeek = (): { week: number; year: number } => {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 1)
  const diff = now.getTime() - start.getTime()
  const oneWeek = 1000 * 60 * 60 * 24 * 7
  const week = Math.floor(diff / oneWeek) + 1
  return { week, year: now.getFullYear() }
}

// Get week date range (Monday to Sunday)
export const getWeekDateRange = (week: number, year: number): { start: Date; end: Date } => {
  const simple = new Date(year, 0, 1 + (week - 1) * 7)
  const dow = simple.getDay()
  const ISOweekStart = simple
  if (dow <= 4) ISOweekStart.setDate(simple.getDate() - simple.getDay() + 1)
  else ISOweekStart.setDate(simple.getDate() + 8 - simple.getDay())

  const start = new Date(ISOweekStart)
  start.setDate(start.getDate() - (start.getDay() === 0 ? 6 : start.getDay() - 1))

  const end = new Date(start)
  end.setDate(end.getDate() + 6)

  return { start, end }
}

// Format week display
export const formatWeekDisplay = (week: number, year: number): string => {
  const { start, end } = getWeekDateRange(week, year)
  const startMonth = start.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  const endMonth = end.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  return `Week-${week} ${year}\n${startMonth} - ${endMonth}`
}

// Get all weeks for a year
export const getWeeksForYear = (year: number): Array<{ week: number; year: number; label: string }> => {
  const weeks = []
  for (let i = 1; i <= 52; i++) {
    weeks.push({
      week: i,
      year,
      label: formatWeekDisplay(i, year),
    })
  }
  return weeks.reverse() // Most recent first
}

// Filter leaderboard by week
export const filterLeaderboardByWeek = (
  allEntries: WeeklyLeaderboardEntry[],
  week: number,
  year: number,
): WeeklyLeaderboardEntry[] => {
  // In a real app, this would filter from database based on match dates
  // For now, return all entries (mock data)
  return allEntries
}
