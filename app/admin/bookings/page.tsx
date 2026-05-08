"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useState } from "react"

export default function BookingsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const bookings = [
    {
      id: "BK001",
      passenger: "John Doe",
      email: "john@example.com",
      phone: "+1-234-567-8900",
      route: "New York - Boston",
      busNumber: "BUS-101",
      date: "2025-01-15",
      time: "09:00 AM",
      seats: ["A1", "A2"],
      amount: 150,
      status: "Confirmed",
    },
    {
      id: "BK002",
      passenger: "Jane Smith",
      email: "jane@example.com",
      phone: "+1-234-567-8901",
      route: "Los Angeles - San Francisco",
      busNumber: "BUS-205",
      date: "2025-01-16",
      time: "02:30 PM",
      seats: ["B3"],
      amount: 85,
      status: "Pending",
    },
    {
      id: "BK003",
      passenger: "Mike Johnson",
      email: "mike@example.com",
      phone: "+1-234-567-8902",
      route: "Chicago - Detroit",
      busNumber: "BUS-312",
      date: "2025-01-17",
      time: "11:00 AM",
      seats: ["C4", "C5"],
      amount: 120,
      status: "Confirmed",
    },
    {
      id: "BK004",
      passenger: "Sarah Williams",
      email: "sarah@example.com",
      phone: "+1-234-567-8903",
      route: "Miami - Orlando",
      busNumber: "BUS-156",
      date: "2025-01-18",
      time: "07:45 AM",
      seats: ["D2"],
      amount: 65,
      status: "Cancelled",
    },
  ]

  const filteredBookings = bookings.filter(
    (booking) =>
      booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.passenger.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Bookings Management</h1>
          <p className="text-muted-foreground mt-2">View and manage all bus bookings</p>
        </div>
        <Button
          onClick={() => {
            alert("Export functionality would trigger here. Connect to your backend to implement CSV/PDF export.")
          }}
        >
          Export Data
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by booking ID, passenger name, or email..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button
              variant="outline"
              onClick={() => {
                alert("Filter panel would open here. Add date range, status, and route filters.")
              }}
            >
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.map((booking) => (
          <Card key={booking.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{booking.passenger}</CardTitle>
                  <CardDescription>
                    {booking.email} • {booking.phone}
                  </CardDescription>
                </div>
                <Badge
                  variant={
                    booking.status === "Confirmed"
                      ? "default"
                      : booking.status === "Pending"
                        ? "secondary"
                        : "destructive"
                  }
                >
                  {booking.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="text-sm text-muted-foreground">Booking ID</p>
                  <p className="font-medium">{booking.id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Route</p>
                  <p className="font-medium">{booking.route}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date & Time</p>
                  <p className="font-medium">
                    {booking.date} at {booking.time}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Bus Number</p>
                  <p className="font-medium">{booking.busNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Seats</p>
                  <p className="font-medium">{booking.seats.join(", ")}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Amount</p>
                  <p className="font-medium">${booking.amount}</p>
                </div>
                <div className="col-span-2 flex gap-2 justify-end">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      alert(
                        `Viewing details for ${booking.passenger} (${booking.id}).\n\nRoute: ${booking.route}\nDate: ${booking.date}\nTime: ${booking.time}`,
                      )
                    }}
                  >
                    View Details
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      alert(`Modify booking ${booking.id}.\n\nThis would open a modal or navigate to an edit page.`)
                    }}
                  >
                    Modify
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      if (confirm(`Are you sure you want to cancel booking ${booking.id} for ${booking.passenger}?`)) {
                        alert(`Booking ${booking.id} cancelled. This would update your database.`)
                      }
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
