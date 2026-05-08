import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const routes = await query(`
      SELECT 
        r.*,
        dc.city_name as departure_city,
        dc.state as departure_state,
        ac.city_name as arrival_city,
        ac.state as arrival_state,
        COUNT(DISTINCT s.schedule_id) as total_schedules
      FROM routes r
      JOIN cities dc ON r.departure_city_id = dc.city_id
      JOIN cities ac ON r.arrival_city_id = ac.city_id
      LEFT JOIN schedules s ON r.route_id = s.route_id
      GROUP BY r.route_id
      ORDER BY dc.city_name, ac.city_name
    `)

    return NextResponse.json({ routes })
  } catch (error) {
    console.error("[v0] Routes API Error:", error)
    return NextResponse.json({ error: "Failed to fetch routes" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { departure_city_id, arrival_city_id, distance_km, estimated_duration_minutes, base_price } = body

    const result = (await query(
      `INSERT INTO routes (departure_city_id, arrival_city_id, distance_km, estimated_duration_minutes, base_price) 
       VALUES (?, ?, ?, ?, ?)`,
      [departure_city_id, arrival_city_id, distance_km, estimated_duration_minutes, base_price],
    )) as any

    return NextResponse.json({ success: true, route_id: result.insertId })
  } catch (error) {
    console.error("[v0] Create route error:", error)
    return NextResponse.json({ error: "Failed to create route" }, { status: 500 })
  }
}
