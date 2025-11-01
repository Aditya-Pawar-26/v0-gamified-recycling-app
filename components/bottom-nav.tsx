"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, RecycleIcon, Trophy, Gift, User } from "lucide-react"
import { cn } from "@/lib/utils"

export function BottomNav() {
  const pathname = usePathname()

  const items = [
    { name: "Home", href: "/dashboard", icon: Home },
    { name: "Upload", href: "/upload", icon: RecycleIcon },
    { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
    { name: "Rewards", href: "/rewards", icon: Gift },
    { name: "Profile", href: "/profile", icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 sm:hidden">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-1 flex-col items-center justify-center py-3 px-2 text-xs font-medium transition-colors",
                isActive ? "text-primary border-t-2 border-primary" : "text-gray-500 hover:text-foreground",
              )}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="truncate">{item.name}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
