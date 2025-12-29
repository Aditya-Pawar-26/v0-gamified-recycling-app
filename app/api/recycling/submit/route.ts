import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const { material, confidence, points, imageUrl, latitude, longitude, locationId } = await request.json()

  try {
    if (!material || !confidence || !points) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const userSession = typeof window !== "undefined" ? localStorage.getItem("user_session") : null
    let userXP = 0

    if (userSession) {
      const session = JSON.parse(userSession)
      const currentUser = session.id || "demo_user"
      const xpKey = `user_xp_${currentUser}`
      userXP = Number.parseInt(localStorage.getItem(xpKey) || "0") + points
      if (typeof window !== "undefined") {
        localStorage.setItem(xpKey, userXP.toString())
      }
    }

    console.log("[v0] Demo mode - recycling submission:", { material, confidence, points, userXP })

    return NextResponse.json({
      success: true,
      data: {
        id: Math.random().toString(36).slice(2),
        material_type: material,
        ai_confidence: confidence,
        points_earned: points,
        image_url: imageUrl,
        latitude: latitude,
        longitude: longitude,
        location_id: locationId,
        user_xp_updated: userXP,
        submitted_at: new Date().toISOString(),
        note: "Demo mode - using localStorage",
      },
    })
  } catch (error) {
    console.error("[v0] Error submitting recycling:", error instanceof Error ? error.message : String(error))
    return NextResponse.json(
      {
        error: "Failed to submit recycling",
        details: error instanceof Error ? error.message : undefined,
      },
      { status: 500 },
    )
  }
}
