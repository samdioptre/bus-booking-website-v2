import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MapPin, ArrowRight, Clock, DollarSign, Star, Filter } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Routes - BusGo",
  description: "Explore our extensive network of bus routes across the country.",
}

export default function RoutesPage() {
  const routes = [
    {
      id: 1,
      from: "New York",
      to: "Boston",
      price: 45,
      duration: "4h 30m",
      frequency: "Every 2 hours",
      rating: 4.8,
      amenities: ["WiFi", "AC", "Charging Ports"],
    },
    {
      id: 2,
      from: "Los Angeles",
      to: "San Francisco",
      price: 65,
      duration: "6h 15m",
      frequency: "Every 3 hours",
      rating: 4.7,
      amenities: ["WiFi", "AC", "Reclining Seats"],
    },
    {
      id: 3,
      from: "Chicago",
      to: "Detroit",
      price: 38,
      duration: "5h 45m",
      frequency: "Every 4 hours",
      rating: 4.6,
      amenities: ["WiFi", "AC", "Snacks"],
    },
    {
      id: 4,
      from: "Miami",
      to: "Orlando",
      price: 32,
      duration: "3h 30m",
      frequency: "Every 1.5 hours",
      rating: 4.9,
      amenities: ["WiFi", "AC", "Entertainment"],
    },
    {
      id: 5,
      from: "Seattle",
      to: "Portland",
      price: 42,
      duration: "3h 15m",
      frequency: "Every 2 hours",
      rating: 4.8,
      amenities: ["WiFi", "AC", "Restroom"],
    },
    {
      id: 6,
      from: "Dallas",
      to: "Houston",
      price: 48,
      duration: "4h",
      frequency: "Every 2.5 hours",
      rating: 4.7,
      amenities: ["WiFi", "AC", "Charging Ports"],
    },
    {
      id: 7,
      from: "Phoenix",
      to: "Las Vegas",
      price: 55,
      duration: "5h 30m",
      frequency: "Every 3 hours",
      rating: 4.6,
      amenities: ["WiFi", "AC", "Snacks"],
    },
    {
      id: 8,
      from: "Philadelphia",
      to: "Washington DC",
      price: 35,
      duration: "2h 45m",
      frequency: "Every 1 hour",
      rating: 4.9,
      amenities: ["WiFi", "AC", "Charging Ports"],
    },
    {
      id: 9,
      from: "San Diego",
      to: "Los Angeles",
      price: 28,
      duration: "2h 30m",
      frequency: "Every 2 hours",
      rating: 4.8,
      amenities: ["WiFi", "AC", "Entertainment"],
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="border-b border-border bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-balance text-4xl font-bold md:text-5xl">Explore Our Routes</h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground leading-relaxed">
              Connecting 500+ destinations across the country with safe and comfortable bus services
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="border-b border-border bg-muted/30 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 gap-3">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="From city" className="pl-9" />
              </div>
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="To city" className="pl-9" />
              </div>
            </div>
            <div className="flex gap-3">
              <Button>Search Routes</Button>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filters
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Routes Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <p className="text-sm text-muted-foreground">Showing {routes.length} routes</p>
          </div>

          <div className="grid gap-6">
            {routes.map((route) => (
              <Card key={route.id} className="overflow-hidden transition-all hover:shadow-lg">
                <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto]">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2 text-lg font-semibold">
                            <MapPin className="h-5 w-5 text-muted-foreground" />
                            {route.from}
                          </div>
                          <ArrowRight className="h-5 w-5 text-primary" />
                          <div className="text-lg font-semibold">{route.to}</div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Star className="h-4 w-4 fill-primary text-primary" />
                          <span>{route.rating} rating</span>
                          <span className="mx-2">•</span>
                          <span>{route.frequency}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">${route.price}</div>
                        <div className="text-sm text-muted-foreground">per person</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-6">
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Duration:</span>
                        <span className="font-medium">{route.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Starting from:</span>
                        <span className="font-medium">${route.price}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {route.amenities.map((amenity, index) => (
                        <span key={index} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center md:flex-col md:justify-center">

                    <Button asChild size="lg" className="w-full md:w-auto">
  <Link href="/book">
    Book Now
    <ArrowRight className="ml-2 h-4 w-4" />
  </Link>
</Button>

                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg">
              Load More Routes
            </Button>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold">500+ Destinations</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Extensive network covering major cities and towns
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold">Daily Departures</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Multiple trips throughout the day for your convenience
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold">Top Rated Service</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                4.8 average rating from thousands of satisfied travelers
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
