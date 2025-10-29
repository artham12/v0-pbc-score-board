"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import type { Player } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface TopWinnersSliderProps {
  players: Player[]
}

export function TopWinnersSlider({ players }: TopWinnersSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoSlide, setAutoSlide] = useState(true)

  const topWinners = players.slice(0, 4).sort((a, b) => b.stats.points - a.stats.points)

  useEffect(() => {
    if (!autoSlide || topWinners.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === topWinners.length - 2 ? 0 : prev + 1))
    }, 4000)

    return () => clearInterval(interval)
  }, [autoSlide, topWinners.length])

  const handlePrev = () => {
    setAutoSlide(false)
    setCurrentIndex((prev) => (prev === 0 ? Math.max(0, topWinners.length - 2) : prev - 1))
  }

  const handleNext = () => {
    setAutoSlide(false)
    setCurrentIndex((prev) => (prev === topWinners.length - 2 ? 0 : prev + 1))
  }

  const getMedalColor = (index: number) => {
    switch (index) {
      case 0:
        return "from-yellow-400 to-yellow-600"
      case 1:
        return "from-gray-300 to-gray-500"
      case 2:
        return "from-orange-400 to-orange-600"
      case 3:
        return "from-blue-400 to-blue-600"
      default:
        return "from-primary to-accent"
    }
  }

  const getMedalEmoji = (index: number) => {
    switch (index) {
      case 0:
        return "🥇"
      case 1:
        return "🥈"
      case 2:
        return "🥉"
      case 3:
        return "⭐"
      default:
        return ""
    }
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-foreground">Top Competition Winners</h3>
          <p className="text-sm text-muted-foreground">This Week's Champions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handlePrev}>
            ←
          </Button>
          <Button variant="outline" size="sm" onClick={handleNext}>
            →
          </Button>
        </div>
      </div>

      {/* Desktop Slider - Show 2 cards with auto-animation */}
      <div className="hidden md:grid grid-cols-2 gap-6">
        {[0, 1].map((offset) => {
          const index = (currentIndex + offset) % topWinners.length
          const player = topWinners[index]
          const rank = index + 1

          return (
            <Link key={`${player.id}-${offset}`} href={`/players/${player.id}`}>
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer h-full group">
                <div className="relative h-80 overflow-hidden">
                  {player.photoUrl ? (
                    <img
                      src={player.photoUrl || "/placeholder.svg"}
                      alt={player.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <span className="text-8xl">👤</span>
                    </div>
                  )}

                  {/* Semi-transparent overlay at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                  {/* Medal Badge */}
                  <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white/95 flex items-center justify-center shadow-xl border-4 border-white">
                    <span className="text-4xl">{getMedalEmoji(rank - 1)}</span>
                  </div>

                  {/* Player Stats Container - positioned at bottom with semi-transparent background */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h4 className="font-bold text-2xl mb-4 text-balance">{player.name}</h4>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center border border-white/20">
                        <p className="text-xs text-white/80">Points</p>
                        <p className="font-bold text-lg text-yellow-300">{player.stats.points}</p>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center border border-white/20">
                        <p className="text-xs text-white/80">Wins</p>
                        <p className="font-bold text-lg text-green-300">{player.stats.wins}</p>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center border border-white/20">
                        <p className="text-xs text-white/80">Matches</p>
                        <p className="font-bold text-lg text-blue-300">{player.stats.totalMatches}</p>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center border border-white/20">
                        <p className="text-xs text-white/80">Win Rate</p>
                        <p className="font-bold text-lg text-purple-300">{(player.stats.winRate * 100).toFixed(0)}%</p>
                      </div>
                    </div>

                    {/* Rank Badge */}
                    <div className="absolute top-6 left-6 bg-black/70 text-white px-4 py-2 rounded-full text-xl font-bold border-2 border-white/30">
                      #{rank}
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Mobile Slider - Show 1 card at a time with auto-animation */}
      <div className="md:hidden">
        <div className="relative">
          <Link href={`/players/${topWinners[currentIndex].id}`}>
            <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer">
              <div className="relative h-96 overflow-hidden">
                {topWinners[currentIndex].photoUrl ? (
                  <img
                    src={topWinners[currentIndex].photoUrl || "/placeholder.svg"}
                    alt={topWinners[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <span className="text-9xl">👤</span>
                  </div>
                )}

                {/* Semi-transparent overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

                {/* Medal Badge */}
                <div className="absolute top-6 right-6 w-20 h-20 rounded-full bg-white/95 flex items-center justify-center shadow-xl border-4 border-white">
                  <span className="text-5xl">{getMedalEmoji(currentIndex)}</span>
                </div>

                {/* Player Stats Container */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h4 className="font-bold text-3xl mb-4 text-balance">{topWinners[currentIndex].name}</h4>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/20">
                      <p className="text-xs text-white/80">Points</p>
                      <p className="font-bold text-2xl text-yellow-300">{topWinners[currentIndex].stats.points}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/20">
                      <p className="text-xs text-white/80">Wins</p>
                      <p className="font-bold text-2xl text-green-300">{topWinners[currentIndex].stats.wins}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/20">
                      <p className="text-xs text-white/80">Matches</p>
                      <p className="font-bold text-2xl text-blue-300">{topWinners[currentIndex].stats.totalMatches}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/20">
                      <p className="text-xs text-white/80">Win Rate</p>
                      <p className="font-bold text-2xl text-purple-300">
                        {(topWinners[currentIndex].stats.winRate * 100).toFixed(0)}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* Rank Badge */}
                <div className="absolute bottom-6 left-6 bg-black/70 text-white px-5 py-3 rounded-full text-2xl font-bold border-2 border-white/30">
                  #{currentIndex + 1}
                </div>
              </div>
            </Card>
          </Link>

          {/* Slide Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {topWinners.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setAutoSlide(false)
                  setCurrentIndex(index)
                }}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex ? "bg-primary w-8 h-3" : "bg-muted w-3 h-3"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
