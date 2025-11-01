"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { RecycleIcon, Target, Trophy } from "lucide-react"

export function QuickActions() {
  const router = useRouter()

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <Button
        onClick={() => router.push("/upload")}
        className="h-16 bg-primary hover:bg-green-700 text-white font-semibold flex flex-col items-center justify-center rounded-xl"
      >
        <RecycleIcon className="w-6 h-6 mb-1" />
        <span className="text-sm">Upload Recycling</span>
      </Button>
      <Button
        onClick={() => router.push("/challenges")}
        className="h-16 bg-secondary hover:bg-teal-700 text-white font-semibold flex flex-col items-center justify-center rounded-xl"
      >
        <Target className="w-6 h-6 mb-1" />
        <span className="text-sm">Join Challenge</span>
      </Button>
      <Button
        onClick={() => router.push("/leaderboard")}
        className="h-16 bg-accent hover:bg-yellow-500 text-foreground font-semibold flex flex-col items-center justify-center rounded-xl"
      >
        <Trophy className="w-6 h-6 mb-1" />
        <span className="text-sm">Leaderboard</span>
      </Button>
    </div>
  )
}
