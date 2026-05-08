"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, ArrowRight, Bus, CreditCard, CheckCircle2, Users, ArrowLeft } from "lucide-react"
import { useState } from "react"

type BookingStep = "route" | "buses" | "seats" | "confirm" | "payment"

export default function BookingPage() {
  const [step, setStep] = useState<BookingStep>("route")
  const [bookingData, setBookingData] = useState({
    from: "",
    to: "",
    date: "",
    busId: "",
    selectedSeats: [] as number[],
  })

  const cities = ["New York, NY", "Los Angeles, CA", "Chicago, IL", "Houston, TX", "Phoenix, AZ", "Philadelphia, PA"]

  const availableBuses = [
    {
      id: "bus-1",
      operator: "BusGo Express",
      departureTime: "08:00 AM",
      arrivalTime: "02:30 PM",
      duration: "6h 30m",
      price: 45,
      seatsAvailable: 28,
      amenities: ["WiFi", "AC", "Charging", "Restroom"],
    },
    {
      id: "bus-2",
      operator: "BusGo Comfort",
      departureTime: "11:30 AM",
      arrivalTime: "06:00 PM",
      duration: "6h 30m",
      price: 52,
      seatsAvailable: 15,
      amenities: ["WiFi", "AC", "Charging", "Restroom", "Snacks"],
    },
    {
      id: "bus-3",
      operator: "BusGo Economy",
      departureTime: "03:00 PM",
      arrivalTime: "09:30 PM",
      duration: "6h 30m",
      price: 38,
      seatsAvailable: 42,
      amenities: ["AC", "Charging"],
    },
    {
      id: "bus-4",
      operator: "BusGo Luxury",
      departureTime: "06:45 PM",
      arrivalTime: "01:15 AM",
      duration: "6h 30m",
      price: 68,
      seatsAvailable: 8,
      amenities: ["WiFi", "AC", "Charging", "Restroom", "Meals", "Extra Legroom"],
    },
  ]

  const selectedBus = availableBuses.find((bus) => bus.id === bookingData.busId)

  const renderSeats = () => {
    const seats = Array.from({ length: 40 }, (_, i) => i + 1)
    const bookedSeats = [3, 7, 12, 15, 22, 28, 31]

    return (
      <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
        {seats.map((seat) => {
          const isBooked = bookedSeats.includes(seat)
          const isSelected = bookingData.selectedSeats.includes(seat)

          return (
            <button
              key={seat}
              type="button"
              disabled={isBooked}
              onClick={() => {
                if (isSelected) {
                  setBookingData({
                    ...bookingData,
                    selectedSeats: bookingData.selectedSeats.filter((s) => s !== seat),
                  })
                } else {
                  setBookingData({
                    ...bookingData,
                    selectedSeats: [...bookingData.selectedSeats, seat],
                  })
                }
              }}
              className={`aspect-square rounded-md border-2 text-sm font-medium transition-all ${
                isBooked
                  ? "border-muted bg-muted text-muted-foreground cursor-not-allowed"
                  : isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background hover:border-primary hover:bg-primary/10"
              }`}
            >
              {seat}
            </button>
          )
        })}
      </div>
    )
  }

  const totalPrice = selectedBus ? selectedBus.price * bookingData.selectedSeats.length : 0

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Section */}
      <section className="border-b border-border bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-balance text-4xl font-bold md:text-5xl">Book Your Journey</h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground leading-relaxed">
              Select your route, choose your bus, and book your seats in just a few clicks
            </p>

            {/* Progress Steps */}
            <div className="mt-8 flex items-center justify-between max-w-2xl">
              {[
                { id: "route", label: "Route & Date" },
                { id: "buses", label: "Select Bus" },
                { id: "seats", label: "Choose Seats" },
                { id: "confirm", label: "Confirm" },
                { id: "payment", label: "Payment" },
              ].map((s, index) => (
                <div key={s.id} className="flex items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                      step === s.id
                        ? "bg-primary text-primary-foreground"
                        : ["route", "buses", "seats", "confirm", "payment"].indexOf(step) >
                            ["route", "buses", "seats", "confirm", "payment"].indexOf(s.id)
                          ? "bg-primary/20 text-primary"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {index + 1}
                  </div>
                  {index < 4 && (
                    <div
                      className={`h-0.5 w-8 md:w-16 ${
                        ["route", "buses", "seats", "confirm", "payment"].indexOf(step) > index
                          ? "bg-primary/20"
                          : "bg-border"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 flex-1">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            {/* Step 1: Route Selection */}
            {step === "route" && (
              <Card className="p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-primary" />
                  Select Route & Date
                </h2>
                <div className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="from" className="text-sm font-medium">
                        From *
                      </label>
                      <select
                        id="from"
                        value={bookingData.from}
                        onChange={(e) => setBookingData({ ...bookingData, from: e.target.value })}
                        className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Select departure city</option>
                        {cities.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="to" className="text-sm font-medium">
                        To *
                      </label>
                      <select
                        id="to"
                        value={bookingData.to}
                        onChange={(e) => setBookingData({ ...bookingData, to: e.target.value })}
                        className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Select destination city</option>
                        {cities.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="date" className="text-sm font-medium">
                      Travel Date *
                    </label>
                    <input
                      type="date"
                      id="date"
                      value={bookingData.date}
                      onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <Button
                    size="lg"
                    onClick={() => setStep("buses")}
                    disabled={!bookingData.from || !bookingData.to || !bookingData.date}
                    className="w-full"
                  >
                    Search Buses
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            )}

            {/* Step 2: Bus Selection */}
            {step === "buses" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                      <Bus className="h-6 w-6 text-primary" />
                      Available Buses
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      {bookingData.from} → {bookingData.to} on {bookingData.date}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setStep("route")}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Change Route
                  </Button>
                </div>

                <div className="grid gap-4">
                  {availableBuses.map((bus) => (
                    <Card
                      key={bus.id}
                      className={`overflow-hidden transition-all cursor-pointer ${
                        bookingData.busId === bus.id ? "ring-2 ring-primary" : "hover:shadow-lg"
                      }`}
                      onClick={() => setBookingData({ ...bookingData, busId: bus.id })}
                    >
                      <div className="p-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <h3 className="text-xl font-bold">{bus.operator}</h3>
                              {bus.seatsAvailable < 10 && (
                                <Badge variant="destructive" className="text-xs">
                                  Only {bus.seatsAvailable} seats left
                                </Badge>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-4 text-sm">
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span>
                                  {bus.departureTime} - {bus.arrivalTime}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4 text-muted-foreground" />
                                <span>{bus.seatsAvailable} seats available</span>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {bus.amenities.map((amenity) => (
                                <Badge key={amenity} variant="secondary" className="text-xs">
                                  {amenity}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-3">
                            <div className="text-right">
                              <div className="text-3xl font-bold">${bus.price}</div>
                              <div className="text-xs text-muted-foreground">per seat</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <Button size="lg" onClick={() => setStep("seats")} disabled={!bookingData.busId} className="w-full">
                  Continue to Seat Selection
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            )}

            {/* Step 3: Seat Selection */}
            {step === "seats" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Users className="h-6 w-6 text-primary" />
                    Select Your Seats
                  </h2>
                  <Button variant="outline" size="sm" onClick={() => setStep("buses")}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Change Bus
                  </Button>
                </div>

                <Card className="p-6">
                  <div className="mb-6 flex items-center justify-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded border-2 border-border bg-background" />
                      <span>Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded border-2 border-primary bg-primary" />
                      <span>Selected</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded border-2 border-muted bg-muted" />
                      <span>Booked</span>
                    </div>
                  </div>

                  {renderSeats()}

                  {bookingData.selectedSeats.length > 0 && (
                    <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">Selected Seats:</div>
                          <div className="text-sm text-muted-foreground">
                            {bookingData.selectedSeats.sort((a, b) => a - b).join(", ")}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">${totalPrice}</div>
                          <div className="text-xs text-muted-foreground">
                            {bookingData.selectedSeats.length} seat(s)
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>

                <Button
                  size="lg"
                  onClick={() => setStep("confirm")}
                  disabled={bookingData.selectedSeats.length === 0}
                  className="w-full"
                >
                  Continue to Confirmation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {step === "confirm" && selectedBus && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                  Confirm Your Booking
                </h2>

                <Card className="p-6">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Journey Details</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Route:</span>
                          <span className="font-medium">
                            {bookingData.from} → {bookingData.to}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Date:</span>
                          <span className="font-medium">{bookingData.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Bus:</span>
                          <span className="font-medium">{selectedBus.operator}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Departure:</span>
                          <span className="font-medium">{selectedBus.departureTime}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Arrival:</span>
                          <span className="font-medium">{selectedBus.arrivalTime}</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <h3 className="font-semibold mb-3">Seat Details</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Selected Seats:</span>
                          <span className="font-medium">
                            {bookingData.selectedSeats.sort((a, b) => a - b).join(", ")}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Number of Passengers:</span>
                          <span className="font-medium">{bookingData.selectedSeats.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Price per Seat:</span>
                          <span className="font-medium">${selectedBus.price}</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Total Amount:</span>
                        <span className="text-3xl font-bold text-primary">${totalPrice}</span>
                      </div>
                    </div>
                  </div>
                </Card>

                <div className="flex gap-4">
                  <Button variant="outline" size="lg" onClick={() => setStep("seats")} className="flex-1">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  <Button size="lg" onClick={() => setStep("payment")} className="flex-1">
                    Proceed to Payment
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 5: Payment */}
            {step === "payment" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <CreditCard className="h-6 w-6 text-primary" />
                  Payment Details
                </h2>

                <Card className="p-6">
                  <form className="space-y-6">
                    <div className="space-y-2">
                      <label htmlFor="cardName" className="text-sm font-medium">
                        Cardholder Name *
                      </label>
                      <input
                        type="text"
                        id="cardName"
                        className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="cardNumber" className="text-sm font-medium">
                        Card Number *
                      </label>
                      <input
                        type="text"
                        id="cardNumber"
                        className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <label htmlFor="expiry" className="text-sm font-medium">
                          Expiry Date *
                        </label>
                        <input
                          type="text"
                          id="expiry"
                          className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="cvv" className="text-sm font-medium">
                          CVV *
                        </label>
                        <input
                          type="text"
                          id="cvv"
                          className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                          placeholder="123"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-lg font-semibold">Total to Pay:</span>
                        <span className="text-3xl font-bold text-primary">${totalPrice}</span>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        onClick={() => setStep("confirm")}
                        className="flex-1"
                      >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back
                      </Button>
                      <Button
                        type="submit"
                        size="lg"
                        className="flex-1"
                        onClick={(e) => {
                          e.preventDefault()
                          alert("Payment successful! Your booking is confirmed.")
                        }}
                      >
                        Complete Payment
                        <CheckCircle2 className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </form>
                </Card>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
