"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, MapPin, Users, Search } from "lucide-react"

export function BookingForm() {
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    date: "",
    passengers: "1",
  })

  const [buses, setBuses] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setBuses([])

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/search-buses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        throw new Error(`Error: ${res.status}`)
      }

      const data = await res.json()
      if (data.success) {
        setBuses(data.buses)
      } else {
        setError("No buses found")
      }
    } catch (err) {
      console.error(err)
      setError("Failed to fetch buses")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="p-6 shadow-xl space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="from">From</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="from"
                placeholder="Departure city"
                value={formData.from}
                onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                className="pl-9"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="to">To</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="to"
                placeholder="Destination city"
                value={formData.to}
                onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                className="pl-9"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Date of Journey</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="pl-9"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="passengers">Passengers</Label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="passengers"
                type="number"
                min="1"
                max="10"
                value={formData.passengers}
                onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                className="pl-9"
                required
              />
            </div>
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          <Search className="mr-2 h-4 w-4" />
          {loading ? "Searching..." : "Search Buses"}
        </Button>
      </form>

      {error && <p className="text-red-500">{error}</p>}

      {buses.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Available Buses:</h3>
          {buses.map((bus) => (
            <Card key={bus.id} className="p-4">
              <p className="font-bold">{bus.name}</p>
              <p>
                From: {bus.from} → To: {bus.to}
              </p>
              <p>Date: {bus.date}</p>
              <p>Seats Available: {bus.seatsAvailable}</p>
            </Card>
          ))}
        </div>
      )}
    </Card>
  )
}
