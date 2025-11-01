"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"

export default function SplashPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        router.push("/dashboard")
      }
    }

    checkAuth()
  }, [router])

  const handleGetStarted = async () => {
    setIsLoading(true)
    router.push("/auth/sign-up")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-32 h-32 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-32 h-32 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-md">
        {/* Logo / Title Animation */}
        <div className="mb-8 animate-pulse">
          <div className="inline-block">
            <div className="text-6xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-teal-600 to-green-600">
              ♻️
            </div>
          </div>
        </div>

        <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">
          Welcome to <span className="text-primary">EcoQuest</span>
        </h1>

        <p className="text-lg text-gray-600 mb-2 leading-relaxed">Turn your recycling into rewards</p>
        <p className="text-sm text-gray-500 mb-8 text-balance">
          Compete with your community, earn points, unlock achievements, and make a real impact on the planet
        </p>

        {/* Quick Features */}
        <div className="mb-10 space-y-3 text-left">
          <div className="flex items-center gap-3">
            <span className="text-xl">🏆</span>
            <span className="text-sm text-gray-700">Climb the leaderboard</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xl">⭐</span>
            <span className="text-sm text-gray-700">Earn points & badges</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xl">🎁</span>
            <span className="text-sm text-gray-700">Redeem awesome rewards</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="space-y-3">
          <Button
            onClick={handleGetStarted}
            disabled={isLoading}
            className="w-full h-12 bg-primary hover:bg-green-700 text-white font-semibold rounded-lg transition-all"
          >
            {isLoading ? "Loading..." : "Get Started"}
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push("/auth/login")}
            className="w-full h-12 border-2 border-primary text-primary hover:bg-green-50 font-semibold rounded-lg transition-all"
          >
            Sign In
          </Button>
        </div>

        {/* Footer text */}
        <p className="text-xs text-gray-500 mt-8">Join thousands of eco-warriors in India</p>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        @keyframes animation-delay-2000 {
          animation-delay: 2s;
        }
        @keyframes animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}
