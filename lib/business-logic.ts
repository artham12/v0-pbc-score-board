import type { Player, Match, LeaderboardEntry, CompetitionStanding } from "./types"

/**
 * Calculate points based on match result
 * Winner gets 30 points, loser gets 10 points
 */
export function calculateMatchPoints(isWinner: boolean): number {
  return isWinner ? 30 : 10
}

/**
 * Calculate player statistics from matches
 */
export function calculatePlayerStats(player: Player, matches: Match[]) {
  const playerMatches = matches.filter(
    (m) => m.team1.players.some((p) => p.id === player.id) || m.team2.players.some((p) => p.id === player.id),
  )

  let wins = 0
  let losses = 0
  let points = 0

  playerMatches.forEach((match) => {
    const isTeam1 = match.team1.players.some((p) => p.id === player.id)
    const isWinner = isTeam1 ? match.winner === "team1" : match.winner === "team2"

    if (isWinner) {
      wins++
      points += calculateMatchPoints(true)
    } else {
      losses++
      points += calculateMatchPoints(false)
    }
  })

  const totalMatches = playerMatches.length
  const winRate = totalMatches > 0 ? wins / totalMatches : 0

  return {
    totalMatches,
    wins,
    losses,
    points,
    winRate,
  }
}

/**
 * Generate leaderboard from players and matches
 */
export function generateLeaderboard(players: Player[], matches: Match[]): LeaderboardEntry[] {
  const entries = players.map((player) => {
    const stats = calculatePlayerStats(player, matches)
    return {
      rank: 0, // Will be set after sorting
      playerId: player.id,
      playerName: player.name,
      points: stats.points,
      matches: stats.totalMatches,
      wins: stats.wins,
      losses: stats.losses,
      winRate: stats.winRate,
    }
  })

  // Sort by points (descending), then by win rate (descending)
  entries.sort((a, b) => {
    if (b.points !== a.points) {
      return b.points - a.points
    }
    return b.winRate - a.winRate
  })

  // Assign ranks
  entries.forEach((entry, index) => {
    entry.rank = index + 1
  })

  return entries
}

/**
 * Generate matches for 8-player competition (2v2 format)
 * Uses round-robin algorithm to ensure fair matchups
 */
export function generateCompetitionMatches(players: Player[]): Match[] {
  if (players.length !== 8) {
    throw new Error("Competition requires exactly 8 players")
  }

  const matches: Match[] = []
  const matchId = () => `match_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

  // Round-robin: Each player plays with every other player
  // Generate 2v2 matches ensuring no player plays twice in same round
  const rounds = generateRounds(players)

  rounds.forEach((round, roundIndex) => {
    round.forEach((matchPair) => {
      const [team1Players, team2Players] = matchPair
      const match: Match = {
        id: matchId(),
        date: new Date(),
        mode: "competition",
        team1: {
          id: `team1_${roundIndex}`,
          players: team1Players,
          score: 0,
        },
        team2: {
          id: `team2_${roundIndex}`,
          players: team2Players,
          score: 0,
        },
        winner: null,
        score1: 0,
        score2: 0,
        status: "pending",
      }
      matches.push(match)
    })
  })

  return matches
}

/**
 * Generate rounds for round-robin tournament
 * Each round has 2 matches (4 players per match, 8 players total)
 */
function generateRounds(players: Player[]): Array<Array<[Player[], Player[]]>> {
  const rounds: Array<Array<[Player[], Player[]]>> = []

  // Simple round-robin: rotate players and create matches
  for (let round = 0; round < 7; round++) {
    const roundMatches: Array<[Player[], Player[]]> = []

    // Create 2 matches per round
    for (let match = 0; match < 2; match++) {
      const team1 = [players[(round + match * 2) % 8], players[(round + match * 2 + 1) % 8]]
      const team2 = [players[(round + match * 2 + 4) % 8], players[(round + match * 2 + 5) % 8]]

      roundMatches.push([team1, team2])
    }

    rounds.push(roundMatches)
  }

  return rounds
}

/**
 * Calculate competition standings
 */
export function calculateCompetitionStandings(players: Player[], matches: Match[]): CompetitionStanding[] {
  const standings: CompetitionStanding[] = players.map((player) => {
    const playerMatches = matches.filter(
      (m) => m.team1.players.some((p) => p.id === player.id) || m.team2.players.some((p) => p.id === player.id),
    )

    let wins = 0
    let losses = 0
    let points = 0

    playerMatches.forEach((match) => {
      if (match.status === "completed") {
        const isTeam1 = match.team1.players.some((p) => p.id === player.id)
        const isWinner = isTeam1 ? match.winner === "team1" : match.winner === "team2"

        if (isWinner) {
          wins++
          points += 50 // Competition points are higher
        } else {
          losses++
          points += 20
        }
      }
    })

    return {
      playerId: player.id,
      playerName: player.name,
      wins,
      losses,
      points,
      rank: 0, // Will be set after sorting
    }
  })

  // Sort by points (descending)
  standings.sort((a, b) => b.points - a.points)

  // Assign ranks
  standings.forEach((standing, index) => {
    standing.rank = index + 1
  })

  return standings
}

/**
 * Get weekly top performers
 */
export function getWeeklyTopPerformers(players: Player[], matches: Match[], limit = 5) {
  const oneWeekAgo = new Date()
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)

  const weeklyMatches = matches.filter((m) => new Date(m.date) >= oneWeekAgo)

  const weeklyStats = players.map((player) => {
    const playerMatches = weeklyMatches.filter(
      (m) => m.team1.players.some((p) => p.id === player.id) || m.team2.players.some((p) => p.id === player.id),
    )

    let wins = 0
    let points = 0

    playerMatches.forEach((match) => {
      const isTeam1 = match.team1.players.some((p) => p.id === player.id)
      const isWinner = isTeam1 ? match.winner === "team1" : match.winner === "team2"

      if (isWinner) {
        wins++
        points += calculateMatchPoints(true)
      } else {
        points += calculateMatchPoints(false)
      }
    })

    return {
      playerId: player.id,
      playerName: player.name,
      wins,
      points,
      matchesPlayed: playerMatches.length,
    }
  })

  return weeklyStats
    .filter((s) => s.matchesPlayed > 0)
    .sort((a, b) => b.points - a.points)
    .slice(0, limit)
}
