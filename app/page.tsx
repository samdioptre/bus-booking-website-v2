import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookingForm } from "@/components/booking-form"
import { Shield, Clock, DollarSign, MapPin, Star, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
   <div
  className="flex flex-col bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: "url('/3.jpg')" }}
>

   {/* Hero Section */}
    <section className="relative overflow-hidden bg-transparent">
    <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center space-y-6">
              <div className="inline-block">
               <span className="inline-flex items-center rounded-full bg-primary text-white px-3 py-1 text-sm font-medium">
  Trusted by 50,000+ travelers
</span>
              </div>
              <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                Travel Comfortably Across the Country
              </h1>
              <p className="text-pretty text-lg text-white drop-shadow-md leading-relaxed">
  Book your bus tickets with ease. Safe, reliable, and affordable travel solutions for everyone.
  Experience hassle-free journeys with BusGo.
</p>
<div className="flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <Link href="/book">
                    Book Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/routes">View Routes</Link>
                </Button>
              </div>
            </div>

            <div id="booking" className="flex items-center">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Why Choose BusGo?</h2>
            <p className="mt-3 text-pretty text-white drop-shadow-md">
  Experience the best in bus travel with our premium services
</p>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="p-6 text-center transition-all hover:shadow-lg">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold">Safe Travel</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your safety is our priority with GPS tracking and verified drivers
              </p>
            </Card>

            <Card className="p-6 text-center transition-all hover:shadow-lg">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold">On-Time Service</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                99% on-time arrival with real-time tracking and updates
              </p>
            </Card>

            <Card className="p-6 text-center transition-all hover:shadow-lg">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold">Best Prices</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Competitive pricing with regular discounts and offers
              </p>
            </Card>

            <Card className="p-6 text-center transition-all hover:shadow-lg">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold">Wide Network</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Connect to 500+ destinations across the country
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Popular Routes</h2>
<p className="mt-3 text-white">
  Explore our most traveled destinations
</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { from: "New York", to: "Boston", price: "$45", duration: "4h 30m" },
              { from: "Los Angeles", to: "San Francisco", price: "$65", duration: "6h 15m" },
              { from: "Chicago", to: "Detroit", price: "$38", duration: "5h 45m" },
              { from: "Miami", to: "Orlando", price: "$32", duration: "3h 30m" },
              { from: "Seattle", to: "Portland", price: "$42", duration: "3h 15m" },
              { from: "Dallas", to: "Houston", price: "$48", duration: "4h" },
            ].map((route, index) => (
              <Card key={index} className="p-6 transition-all hover:shadow-lg">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{route.from}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowRight className="h-4 w-4 text-primary" />
                      <span className="font-semibold">{route.to}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{route.duration}</span>
                      <span className="text-lg font-bold text-foreground">{route.price}</span>
                    </div>
                  </div>
                  
                  
            <Link href="/book">
              <Button size="sm">Book</Button>
              </Link>





                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/routes">
                View All Routes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
               
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">What Our Customers Say</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Sarah Johnson",
                role: "Regular Commuter",
                content:
                  "BusGo has made my daily commute so much easier. The buses are always on time and comfortable. Highly recommend!",
                rating: 5,
              },
              {
                name: "Michael Chen",
                role: "Business Traveler",
                content:
                  "Professional service with great amenities. The booking process is smooth and customer support is excellent.",
                rating: 5,
              },
              {
                name: "Emily Rodriguez",
                role: "Tourist",
                content:
                  "Used BusGo for my cross-country trip. Safe, affordable, and the staff was incredibly helpful throughout.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="p-6">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{testimonial.content}</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        
                </div>
         

              </Card>
            ))}
          </div>
        </div>
       
      </section>




      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden bg-primary text-primary-foreground">
            <div className="p-8 text-center md:p-12">
              <h2 className="text-balance text-3xl font-bold md:text-4xl">Ready to Start Your Journey?</h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/90 leading-relaxed">
                Join thousands of satisfied travelers who choose BusGo for their bus travel needs. Book your ticket
                today and experience the difference.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/book">Book a Ticket</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                  asChild
                >
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
