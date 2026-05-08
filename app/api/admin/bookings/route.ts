import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const search = searchParams.get("search")

    let sql = `
      SELECT 
        b.booking_id,
        b.booking_reference,
        b.number_of_passengers,
        b.total_amount,
        b.booking_status,
        b.payment_status,
        b.booking_date,
        CONCAT(u.first_name, ' ', u.last_name) as customer_name,
        u.email as customer_email,
        dc.city_name as departure_city,
        ac.city_name as arrival_city,
        t.trip_date,
        s.departure_time
      FROM bookings b
      JOIN users u ON b.user_id = u.user_id
      JOIN trips t ON b.trip_id = t.trip_id
      JOIN schedules s ON t.schedule_id = s.schedule_id
      JOIN routes r ON s.route_id = r.route_id
      JOIN cities dc ON r.departure_city_id = dc.city_id
      JOIN cities ac ON r.arrival_city_id = ac.city_id
      WHERE 1=1
    `

    const params: any[] = []

    if (status) {
      sql += " AND b.booking_status = ?"
      params.push(status)
    }

    if (search) {
      sql += " AND (b.booking_reference LIKE ? OR u.first_name LIKE ? OR u.last_name LIKE ?)"
      const searchTerm = `%${search}%`
      params.push(searchTerm, searchTerm, searchTerm)
    }

    sql += " ORDER BY b.booking_date DESC LIMIT 100"

    const bookings = await query(sql, params)

    return NextResponse.json({ bookings })
  } catch (error) {
    console.error("[v0] Bookings API Error:", error)
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 })
  }
}
