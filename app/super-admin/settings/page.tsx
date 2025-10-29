"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Save } from "lucide-react"

export default function SettingsPage() {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [settings, setSettings] = useState({
    clubName: "Pekan Badminton Club",
    primaryColor: "#00FFFF",
    accentColor: "#FF2D95",
    secondaryColor: "#32FF7E",
    weeklyResetDay: "Monday",
    normalModeWinPoints: "50",
    normalModeLossPoints: "20",
    competitionModeWinPoints: "100",
    competitionModeLossPoints: "30",
  })

  useEffect(() => {
    const session = localStorage.getItem("adminSession")
    if (!session) {
      router.push("/super-admin/login")
      return
    }
    const parsed = JSON.parse(session)
    if (parsed.role !== "super_admin") {
      router.push("/unauthorized")
      return
    }
    setIsAuthorized(true)
  }, [router])

  if (!isAuthorized) return null

  const handleChange = (key: string, value: string) => {
    setSettings({ ...settings, [key]: value })
  }

  const handleSave = () => {
    localStorage.setItem("pbcSettings", JSON.stringify(settings))
    alert("Settings saved successfully!")
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-20">
      <Header title="Global Settings" showLogout={true} isAdmin={true} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Global Settings</h2>
          <p className="text-slate-400">Configure system-wide settings and branding</p>
        </div>

        {/* Branding Settings */}
        <Card className="border-slate-700 bg-slate-800/50 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-white">Branding</CardTitle>
            <CardDescription className="text-slate-400">Customize club name and colors</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="clubName" className="text-slate-200">
                  Club Name
                </Label>
                <Input
                  id="clubName"
                  value={settings.clubName}
                  onChange={(e) => handleChange("clubName", e.target.value)}
                  className="bg-slate-700/50 border-slate-600 text-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="primaryColor" className="text-slate-200">
                    Primary Color
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="primaryColor"
                      type="color"
                      value={settings.primaryColor}
                      onChange={(e) => handleChange("primaryColor", e.target.value)}
                      className="w-12 h-10 bg-slate-700/50 border-slate-600"
                    />
                    <Input
                      value={settings.primaryColor}
                      onChange={(e) => handleChange("primaryColor", e.target.value)}
                      className="flex-1 bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accentColor" className="text-slate-200">
                    Accent Color
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="accentColor"
                      type="color"
                      value={settings.accentColor}
                      onChange={(e) => handleChange("accentColor", e.target.value)}
                      className="w-12 h-10 bg-slate-700/50 border-slate-600"
                    />
                    <Input
                      value={settings.accentColor}
                      onChange={(e) => handleChange("accentColor", e.target.value)}
                      className="flex-1 bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="secondaryColor" className="text-slate-200">
                    Secondary Color
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="secondaryColor"
                      type="color"
                      value={settings.secondaryColor}
                      onChange={(e) => handleChange("secondaryColor", e.target.value)}
                      className="w-12 h-10 bg-slate-700/50 border-slate-600"
                    />
                    <Input
                      value={settings.secondaryColor}
                      onChange={(e) => handleChange("secondaryColor", e.target.value)}
                      className="flex-1 bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Scoring Settings */}
        <Card className="border-slate-700 bg-slate-800/50 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-white">Scoring Rules</CardTitle>
            <CardDescription className="text-slate-400">Configure points for wins and losses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-white mb-4">Normal Mode</h4>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="normalWin" className="text-slate-200">
                      Win Points
                    </Label>
                    <Input
                      id="normalWin"
                      type="number"
                      value={settings.normalModeWinPoints}
                      onChange={(e) => handleChange("normalModeWinPoints", e.target.value)}
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="normalLoss" className="text-slate-200">
                      Loss Points
                    </Label>
                    <Input
                      id="normalLoss"
                      type="number"
                      value={settings.normalModeLossPoints}
                      onChange={(e) => handleChange("normalModeLossPoints", e.target.value)}
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4">Competition Mode</h4>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="compWin" className="text-slate-200">
                      Win Points
                    </Label>
                    <Input
                      id="compWin"
                      type="number"
                      value={settings.competitionModeWinPoints}
                      onChange={(e) => handleChange("competitionModeWinPoints", e.target.value)}
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="compLoss" className="text-slate-200">
                      Loss Points
                    </Label>
                    <Input
                      id="compLoss"
                      type="number"
                      value={settings.competitionModeLossPoints}
                      onChange={(e) => handleChange("competitionModeLossPoints", e.target.value)}
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Settings */}
        <Card className="border-slate-700 bg-slate-800/50 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-white">System Settings</CardTitle>
            <CardDescription className="text-slate-400">Configure system behavior</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="resetDay" className="text-slate-200">
                  Weekly Reset Day
                </Label>
                <select
                  id="resetDay"
                  value={settings.weeklyResetDay}
                  onChange={(e) => handleChange("weeklyResetDay", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white"
                >
                  <option>Monday</option>
                  <option>Tuesday</option>
                  <option>Wednesday</option>
                  <option>Thursday</option>
                  <option>Friday</option>
                  <option>Saturday</option>
                  <option>Sunday</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <Button onClick={handleSave} className="w-full bg-accent hover:bg-accent/90 text-slate-900 py-6 text-lg">
          <Save className="h-5 w-5 mr-2" />
          Save All Settings
        </Button>
      </div>

      <BottomNav isAdmin={true} isSuperAdmin={true} />
    </main>
  )
}
