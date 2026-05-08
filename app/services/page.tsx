import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Wifi,
  Armchair,
  Battery,
  Coffee,
  Shield,
  MapPin,
  Smartphone,
  HeadphonesIcon,
  Tv,
  UtensilsCrossed,
  Zap,
  Clock,
} from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Services - BusGo",
  description: "Discover the premium services and amenities we offer for comfortable bus travel.",
}

export default function ServicesPage() {
  const services = [
    {
      icon: Wifi,
      title: "Free WiFi",
      description: "Stay connected throughout your journey with high-speed internet access on all our buses.",
    },
    {
      icon: Armchair,
      title: "Comfortable Seating",
      description: "Enjoy reclining seats with extra legroom designed for maximum comfort during long trips.",
    },
    {
      icon: Battery,
      title: "Charging Ports",
      description: "Keep your devices powered with USB and electrical outlets at every seat.",
    },
    {
      icon: Coffee,
      title: "Complimentary Refreshments",
      description: "Enjoy free water and snacks during your journey to keep you refreshed.",
    },
    {
      icon: Shield,
      title: "GPS Tracking",
      description: "Real-time bus tracking for your safety and peace of mind throughout the journey.",
    },
    {
      icon: MapPin,
      title: "Multiple Pickup Points",
      description: "Convenient boarding locations across the city to make your travel hassle-free.",
    },
    {
      icon: Smartphone,
      title: "Mobile Tickets",
      description: "Go paperless with digital tickets accessible directly from your smartphone.",
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Customer Support",
      description: "Our dedicated support team is always available to assist you with any queries.",
    },
    {
      icon: Tv,
      title: "Entertainment System",
      description: "Enjoy movies, music, and games on personal screens available on select routes.",
    },
    {
      icon: UtensilsCrossed,
      title: "Onboard Dining",
      description: "Quality meals and beverages available for purchase on longer routes.",
    },
    {
      icon: Zap,
      title: "Express Services",
      description: "Fast-track routes with minimal stops for quicker journeys between major cities.",
    },
    {
      icon: Clock,
      title: "Flexible Booking",
      description: "Easy rescheduling and cancellation options with our flexible booking policies.",
    },
  ]

  const serviceCategories = [
    {
      title: "Premium Class",
      description: "Experience luxury travel with our premium seating options",
      features: ["Extra Legroom", "Priority Boarding", "Premium Snacks", "Blankets & Pillows"],
      price: "From $20 extra",
    },
    {
      title: "Economy Class",
      description: "Affordable and comfortable travel for budget-conscious passengers",
      features: ["Standard Seating", "WiFi Access", "Basic Amenities", "Charging Ports"],
      price: "Standard rates",
    },
    {
      title: "Group Bookings",
      description: "Special rates for groups traveling together",
      features: ["Discounted Rates", "Flexible Seating", "Group Coordination", "Dedicated Support"],
      price: "Up to 20% off",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="border-b border-border bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-balance text-4xl font-bold md:text-5xl">Our Services</h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground leading-relaxed">
              Premium amenities and services designed to make your bus journey comfortable, convenient, and enjoyable
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Amenities & Features</h2>
            <p className="mt-3 text-pretty text-muted-foreground">Everything you need for a comfortable journey</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="p-6 transition-all hover:shadow-lg">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Travel Classes</h2>
            <p className="mt-3 text-pretty text-muted-foreground">Choose the service that fits your needs and budget</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {serviceCategories.map((category, index) => (
              <Card key={index} className="flex flex-col p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold">{category.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{category.description}</p>
                </div>
                <ul className="mb-6 flex-1 space-y-2">
                  {category.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="space-y-3">
                  <div className="text-lg font-bold text-primary">{category.price}</div>
                  <Button className="w-full">Learn More</Button>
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
              <h2 className="text-balance text-3xl font-bold md:text-4xl">Experience Premium Travel Today</h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/90 leading-relaxed">
                Book your next journey and discover why thousands choose BusGo for their travel needs
              </p>
              <div className="mt-8">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/">Book Now</Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
