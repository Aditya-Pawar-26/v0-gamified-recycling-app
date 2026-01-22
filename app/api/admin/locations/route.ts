import { NextResponse } from "next/server"

// Use localStorage key for client-side storage fallback
const STORAGE_KEY = "admin_locations"

export async function GET() {
  // Return flag indicating client should use localStorage
  return NextResponse.json({ useLocalStorage: true, data: [] })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, latitude, longitude, radius_meters } = body

    const newLocation = {
      id: `loc_${Date.now()}`,
      name: name || "",
      latitude: latitude || 0,
      longitude: longitude || 0,
      radius_meters: radius_meters || 100,
      active: true,
      created_at: new Date().toISOString(),
    }

    // Return the new location - client will handle localStorage storage
    return NextResponse.json(newLocation)
  } catch (error) {
    console.error("[v0] Location creation error:", error)
    return NextResponse.json({ error: "Failed to create location" }, { status: 500 })
  }
}
