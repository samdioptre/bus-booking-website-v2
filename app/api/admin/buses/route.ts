import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const buses = await query(`
      SELECT 
        b.*,
        COUNT(DISTINCT t.trip_id) as total_trips
      FROM buses b
      LEFT JOIN schedules s ON b.bus_id = s.bus_id
      LEFT JOIN trips t ON s.schedule_id = t.schedule_id
      GROUP BY b.bus_id
      ORDER BY b.bus_number
    `)

    return NextResponse.json({ buses })
  } catch (error) {
    console.error("[v0] Buses API Error:", error)
    return NextResponse.json({ error: "Failed to fetch buses" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { bus_number, bus_type, total_seats, amenities, registration_number } = body

    const result = (await query(
      `INSERT INTO buses (bus_number, bus_type, total_seats, amenities, registration_number) 
       VALUES (?, ?, ?, ?, ?)`,
      [bus_number, bus_type, total_seats, amenities, registration_number],
    )) as any

    return NextResponse.json({ success: true, bus_id: result.insertId })
  } catch (error) {
    console.error("[v0] Create bus error:", error)
    return NextResponse.json({ error: "Failed to create bus" }, { status: 500 })
  }
}
