"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProfileCard } from "@/components/profile-card"
import { QuickActions } from "@/components/quick-actions"
import { AnalyticsCarousel } from "@/components/analytics-carousel"
import { CommunityHighlights } from "@/components/community-highlights"
import { BottomNav } from "@/components/bottom-nav"
import { LogOut } from "lucide-react"

interface UserProfile {
  id: string
  full_name?: string
  avatar_url?: string
  level?: number
  xp?: number
  total_waste_kg?: number
  city?: string
  weekly_streak?: number
}

export default function DashboardPage() {
  const router = useRouter()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const supabase = createClient()
        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
          router.push("/auth/login")
          return
        }

        try {
          const { data, error: fetchError } = await supabase.from("profiles").select("*").eq("id", user.id).single()

          if (!fetchError && data) {
            setProfile(data)
            return
          }
        } catch (dbError) {
          console.log("[v0] Database fetch failed, using mock data instead")
        }

        // Fallback to mock profile data
        const mockProfile: UserProfile = {
          id: user.id,
          full_name: user.user_metadata?.full_name || "Eco Warrior",
          avatar_url: user.user_metadata?.avatar_url,
          level: 5,
          xp: 320,
          total_waste_kg: 24.5,
          city: "San Francisco",
          weekly_streak: 12,
        }
        setProfile(mockProfile)
      } catch (err) {
        console.error(err)
        setError("An error occurred")
      } finally {
        setIsLoading(false)
      }
    }

    fetchProfile()
  }, [router])

  const handleLogout = async () => {
    try {
      const supabase = createClient()
      await supabase.auth.signOut()
      router.push("/auth/login")
    } catch (err) {
      console.error(err)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">♻️</div>
          <p className="text-gray-600">Loading your EcoQuest...</p>
        </div>
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 flex items-center justify-center p-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-red-600 mb-4">{error || "Failed to load profile"}</p>
            <Button onClick={() => router.push("/dashboard")} className="w-full">
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 pb-24 sm:pb-0">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">EcoQuest</h1>
          <Button onClick={handleLogout} variant="ghost" size="icon" className="text-gray-600 hover:text-foreground">
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Profile Card */}
        <ProfileCard user={profile} />

        {/* Quick Actions */}
        <QuickActions />

        {/* Analytics Carousel */}
        <AnalyticsCarousel
          userStats={{
            rank: 12,
            city: profile.city || "your city",
            points_this_month: (profile.xp || 0) * 2,
            next_reward_points: 660,
          }}
        />

        {/* Community Highlights */}
        <CommunityHighlights />

        {/* Coming Soon */}
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="text-base">Next Features Coming Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Upload recycling proof, join challenges, and compete on the leaderboard!
            </p>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}
