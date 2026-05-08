import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { booking_status } = body

    await query("UPDATE bookings SET booking_status = ? WHERE booking_id = ?", [booking_status, params.id])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Update booking error:", error)
    return NextResponse.json({ error: "Failed to update booking" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await query('UPDATE bookings SET booking_status = "cancelled", cancellation_date = NOW() WHERE booking_id = ?', [
      params.id,
    ])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Cancel booking error:", error)
    return NextResponse.json({ error: "Failed to cancel booking" }, { status: 500 })
  }
}
