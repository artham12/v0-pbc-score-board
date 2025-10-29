"use client"
import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, Trophy } from "lucide-react"
import { getCurrentWeek, getWeeksForYear, formatWeekDisplay, type WeeklyLeaderboardEntry } from "@/lib/weekly-stats"

interface WeeklyLeaderboardProps {
  entries: WeeklyLeaderboardEntry[]
  mode?: "normal" | "competition"
}

export function WeeklyLeaderboard({ entries, mode = "normal" }: WeeklyLeaderboardProps) {
  const currentWeek = getCurrentWeek()
  const [selectedWeek, setSelectedWeek] = useState(currentWeek.week)
  const [selectedYear, setSelectedYear] = useState(currentWeek.year)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const weeks = useMemo(() => getWeeksForYear(selectedYear), [selectedYear])
  const champion = entries.length > 0 ? entries[0] : null

  return (
    <div className="space-y-4">
      {/* Week Selector */}
      <Card className="border-border">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Current Week</p>
              <p className="text-lg font-bold text-foreground">{formatWeekDisplay(selectedWeek, selectedYear)}</p>
            </div>

            <div className="relative">
              <Button
                variant="outline"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2"
              >
                Select Week
                <ChevronDown className="h-4 w-4" />
              </Button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-card border border-border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
                  <div className="p-3 border-b border-border sticky top-0 bg-card">
                    <p className="text-xs font-semibold text-muted-foreground">SELECT WEEK</p>
                  </div>
                  <div className="p-2 space-y-1">
                    {weeks.map((week) => (
                      <button
                        key={`${week.week}-${week.year}`}
                        onClick={() => {
                          setSelectedWeek(week.week)
                          setSelectedYear(week.year)
                          setIsDropdownOpen(false)
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedWeek === week.week && selectedYear === week.year
                            ? "bg-primary text-primary-foreground font-semibold"
                            : "hover:bg-muted text-foreground"
                        }`}
                      >
                        {week.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Champion Display */}
      {champion && (
        <Card className="border-accent bg-accent/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Trophy className="h-8 w-8 text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">Week Champion</p>
                <p className="text-2xl font-bold text-accent">{champion.playerName}</p>
                <p className="text-sm text-muted-foreground">{champion.points} points</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Leaderboard Table */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Weekly Standings</CardTitle>
          <CardDescription>
            {mode === "competition" ? "Competition Mode" : "Normal Mode"} - Week {selectedWeek}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Rank</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Player</th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">MP</th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">W</th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">L</th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Win Rate</th>
                  <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Points</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.playerId} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4">
                      <span className="font-bold text-lg">{entry.rank}</span>
                    </td>
                    <td className="py-3 px-4 font-medium text-foreground">{entry.playerName}</td>
                    <td className="py-3 px-4 text-center">{entry.matches}</td>
                    <td className="py-3 px-4 text-center text-green-600 font-semibold">{entry.wins}</td>
                    <td className="py-3 px-4 text-center text-red-600 font-semibold">{entry.losses}</td>
                    <td className="py-3 px-4 text-center">{(entry.winRate * 100).toFixed(1)}%</td>
                    <td className="py-3 px-4 text-right font-bold text-primary">{entry.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
