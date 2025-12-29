import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // For now, return hardcoded initial data that admin can modify
    const rewards = [
      {
        id: "1",
        name: "Eco Bag",
        description: "Reusable shopping bag",
        points_required: 50,
        sponsor: "GreenCorp",
        stock_count: 25,
        icon: "👜",
        category: "Merchandise",
      },
      {
        id: "2",
        name: "Water Bottle",
        description: "Sustainable water bottle",
        points_required: 75,
        sponsor: "EcoLife",
        stock_count: 15,
        icon: "💧",
        category: "Merchandise",
      },
      {
        id: "3",
        name: "Plant Seed Kit",
        description: "Grow your own plants",
        points_required: 100,
        sponsor: "GreenLife",
        stock_count: 8,
        icon: "🌱",
        category: "Garden",
      },
    ]
    return NextResponse.json({
      success: true,
      data: rewards,
    })
  } catch (error) {
    console.error("[v0] Failed to fetch rewards:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch rewards" }, { status: 500 })
  }
}
