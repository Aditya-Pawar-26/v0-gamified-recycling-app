import { createClient } from "@supabase/supabase-js"
import { type NextRequest, NextResponse } from "next/server"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

// GET user progress by email
export async function GET(request: NextRequest) {
  try {
    const email = request.nextUrl.searchParams.get("email")
    
    if (!email) {
      return NextResponse.json({ error: "Email required" }, { status: 400 })
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("email", email)

    if (error) {
      console.error("[v0] Profile fetch error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // If no profile exists, return default values
    if (!data || data.length === 0) {
      return NextResponse.json({
        xp: 0,
        level: 1,
        total_waste_kg: 0,
        weekly_streak: 0,
        claimed_rewards: [],
      })
    }
    
    const profile = data[0]

    // Also fetch claimed rewards if user has an id
    let claimedRewards: string[] = []
    if (profile.id) {
      const { data: rewards } = await supabase
        .from("user_rewards")
        .select("reward_id")
        .eq("user_id", profile.id)
      claimedRewards = rewards?.map((r: { reward_id: string }) => r.reward_id) || []
    }

    return NextResponse.json({
      ...profile,
      claimed_rewards: claimedRewards,
    })
  } catch (error) {
    console.error("[v0] Progress fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch progress" }, { status: 500 })
  }
}

// POST to update user progress
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, xp, level, full_name, city, bio, avatar_url, total_waste_kg, weekly_streak } = body

    if (!email) {
      return NextResponse.json({ error: "Email required" }, { status: 400 })
    }

    // Check if profile exists
    const { data: existingProfiles } = await supabase
      .from("profiles")
      .select("id, xp")
      .eq("email", email)

    const existingProfile = existingProfiles && existingProfiles.length > 0 ? existingProfiles[0] : null

    if (existingProfile) {
      // Update existing profile
      const updateData: Record<string, unknown> = { updated_at: new Date().toISOString() }
      
      if (xp !== undefined) updateData.xp = xp
      if (level !== undefined) updateData.level = level
      if (full_name !== undefined) updateData.full_name = full_name
      if (city !== undefined) updateData.city = city
      if (bio !== undefined) updateData.bio = bio
      if (avatar_url !== undefined) updateData.avatar_url = avatar_url
      if (total_waste_kg !== undefined) updateData.total_waste_kg = total_waste_kg
      if (weekly_streak !== undefined) updateData.weekly_streak = weekly_streak

      const { data, error } = await supabase
        .from("profiles")
        .update(updateData)
        .eq("email", email)
        .select()

      if (error) {
        console.error("[v0] Profile update error:", error)
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json(data && data.length > 0 ? data[0] : { email, ...updateData })
    } else {
      // Create new profile
      const { data, error } = await supabase
        .from("profiles")
        .insert({
          email,
          xp: xp || 0,
          level: level || 1,
          full_name: full_name || "",
          city: city || "",
          bio: bio || "",
          avatar_url: avatar_url || "",
          total_waste_kg: total_waste_kg || 0,
          weekly_streak: weekly_streak || 0,
        })
        .select()

      if (error) {
        console.error("[v0] Profile create error:", error)
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json(data && data.length > 0 ? data[0] : { email, xp: xp || 0, level: level || 1 })
    }
  } catch (error) {
    console.error("[v0] Progress update error:", error)
    return NextResponse.json({ error: "Failed to update progress" }, { status: 500 })
  }
}

// PATCH to add XP (incremental update)
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, addXp } = body

    if (!email || addXp === undefined) {
      return NextResponse.json({ error: "Email and addXp required" }, { status: 400 })
    }

    // Get current profile
    const { data: profiles, error: fetchError } = await supabase
      .from("profiles")
      .select("id, xp, level")
      .eq("email", email)

    if (fetchError) {
      console.error("[v0] Profile fetch error:", fetchError)
      return NextResponse.json({ error: fetchError.message }, { status: 500 })
    }

    const profile = profiles && profiles.length > 0 ? profiles[0] : null
    const currentXp = profile?.xp || 0
    const newXp = currentXp + addXp
    const newLevel = Math.floor(newXp / 100) + 1

    if (profile) {
      // Update existing profile
      const { data, error } = await supabase
        .from("profiles")
        .update({ 
          xp: newXp, 
          level: newLevel,
          updated_at: new Date().toISOString() 
        })
        .eq("email", email)
        .select()

      if (error) {
        console.error("[v0] XP update error:", error)
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json(data && data.length > 0 ? data[0] : { xp: newXp, level: newLevel })
    } else {
      // Create new profile with the XP
      const { data, error } = await supabase
        .from("profiles")
        .insert({
          email,
          xp: newXp,
          level: newLevel,
        })
        .select()

      if (error) {
        console.error("[v0] Profile create error:", error)
        // If creation fails, still return the calculated values
        return NextResponse.json({
          email,
          xp: newXp,
          level: newLevel,
          total_waste_kg: 0,
          weekly_streak: 0,
          claimed_rewards: [],
        })
      }

      return NextResponse.json(data && data.length > 0 ? data[0] : { email, xp: newXp, level: newLevel })
    }
  } catch (error) {
    console.error("[v0] XP add error:", error)
    return NextResponse.json({ error: "Failed to add XP" }, { status: 500 })
  }
}
