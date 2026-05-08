import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const customers = await query(`
      SELECT 
        u.user_id,
        u.email,
        u.first_name,
        u.last_name,
        u.phone_number,
        u.created_at,
        COUNT(DISTINCT b.booking_id) as total_bookings,
        COALESCE(SUM(CASE WHEN b.payment_status = 'paid' THEN b.total_amount ELSE 0 END), 0) as total_spent,
        MAX(b.booking_date) as last_booking_date
      FROM users u
      LEFT JOIN bookings b ON u.user_id = b.user_id
      WHERE u.role = 'customer'
      GROUP BY u.user_id
      ORDER BY total_bookings DESC, u.created_at DESC
      LIMIT 100
    `)

    return NextResponse.json({ customers })
  } catch (error) {
    console.error("[v0] Customers API Error:", error)
    return NextResponse.json({ error: "Failed to fetch customers" }, { status: 500 })
  }
}
