import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    // Get total bookings
    const [bookingsCount] = (await query("SELECT COUNT(*) as count FROM bookings")) as any[]

    // Get total revenue
    const [revenue] = (await query(
      'SELECT SUM(total_amount) as total FROM bookings WHERE payment_status = "paid"',
    )) as any[]

    // Get active buses
    const [busesCount] = (await query("SELECT COUNT(*) as count FROM buses WHERE is_active = TRUE")) as any[]

    // Get active routes
    const [routesCount] = (await query("SELECT COUNT(*) as count FROM routes WHERE is_active = TRUE")) as any[]

    // Get recent bookings (last 7 days)
    const recentBookings = await query(
      `SELECT 
        DATE(booking_date) as date,
        COUNT(*) as count
       FROM bookings 
       WHERE booking_date >= DATE_SUB(NOW(), INTERVAL 7 DAY)
       GROUP BY DATE(booking_date)
       ORDER BY date DESC`,
    )

    return NextResponse.json({
      totalBookings: bookingsCount.count,
      totalRevenue: revenue.total || 0,
      activeBuses: busesCount.count,
      activeRoutes: routesCount.count,
      recentBookings,
    })
  } catch (error) {
    console.error("[v0] Stats API Error:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
