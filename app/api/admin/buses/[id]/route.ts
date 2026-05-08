import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { bus_type, total_seats, amenities, is_active } = body

    await query(
      `UPDATE buses 
       SET bus_type = ?, total_seats = ?, amenities = ?, is_active = ?
       WHERE bus_id = ?`,
      [bus_type, total_seats, amenities, is_active, params.id],
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Update bus error:", error)
    return NextResponse.json({ error: "Failed to update bus" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await query("UPDATE buses SET is_active = FALSE WHERE bus_id = ?", [params.id])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Delete bus error:", error)
    return NextResponse.json({ error: "Failed to delete bus" }, { status: 500 })
  }
}
