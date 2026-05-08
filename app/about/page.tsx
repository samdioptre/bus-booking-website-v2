
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Target, Eye, Award, Users, TrendingUp, Heart } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About Us - BusGo",
  description: "Learn about BusGo, our mission, and our commitment to providing safe and comfortable bus travel.",
}

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Customer First",
      description:
        "We prioritize customer satisfaction in every decision we make, ensuring comfortable and reliable travel experiences.",
    },
    {
      icon: Award,
      title: "Quality Service",
      description:
        "Maintaining the highest standards of service quality through continuous improvement and innovation.",
    },
    {
      icon: Heart,
      title: "Safety & Care",
      description: "Your safety is our top priority with trained drivers, maintained vehicles, and 24/7 support.",
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "Building strong connections within communities we serve and contributing to sustainable travel.",
    },
  ]

  const milestones = [
    { year: "2015", title: "Company Founded", description: "Started with a vision to transform bus travel" },
    { year: "2017", title: "100 Routes", description: "Expanded network across major cities" },
    { year: "2019", title: "1M Travelers", description: "Reached milestone of serving 1 million passengers" },
    { year: "2021", title: "Premium Services", description: "Launched luxury bus services" },
    { year: "2023", title: "500+ Destinations", description: "Covering the entire country" },
    { year: "2024", title: "Industry Leader", description: "Recognized as top bus service provider" },
  ]

  const stats = [
    { number: "50,000+", label: "Happy Travelers" },
    { number: "500+", label: "Destinations" },
    { number: "1,000+", label: "Daily Trips" },
    { number: "4.8/5", label: "Average Rating" },
  ]

  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="border-b border-border bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-balance text-4xl font-bold md:text-5xl">About BusGo</h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground leading-relaxed">
              Connecting people and places with safe, comfortable, and reliable bus transportation since 2015
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary md:text-4xl">{stat.number}</div>
                <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <Target className="h-4 w-4" />
                  Our Mission
                </div>
                <h2 className="text-balance text-3xl font-bold md:text-4xl">Transforming Bus Travel Experience</h2>
              </div>
              <p className="text-pretty text-muted-foreground leading-relaxed">
                BusGo was founded with a simple yet powerful mission: to make bus travel accessible, comfortable, and
                reliable for everyone. We believe that quality transportation should be available to all, connecting
                communities and creating opportunities.
              </p>
              <p className="text-pretty text-muted-foreground leading-relaxed">
                Over the years, we've grown from a small startup to one of the country's leading bus service providers,
                serving thousands of passengers daily across hundreds of routes. Our commitment to excellence, safety,
                and customer satisfaction remains at the core of everything we do.
              </p>
              <Button size="lg" asChild>
                <Link href="/careers">Join Our Team</Link>
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <Eye className="h-4 w-4" />
                  Our Vision
                </div>
                <h2 className="text-balance text-3xl font-bold md:text-4xl">Leading the Future of Transportation</h2>
              </div>
              <p className="text-pretty text-muted-foreground leading-relaxed">
                We envision a future where bus travel is the preferred choice for millions, offering an eco-friendly,
                affordable, and comfortable alternative to other modes of transportation.
              </p>
              <p className="text-pretty text-muted-foreground leading-relaxed">
                Through continuous innovation in technology, service quality, and customer experience, we're building a
                sustainable transportation network that connects people, supports local economies, and reduces
                environmental impact.
              </p>
              <div className="flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-primary" />
                <div>
                  <div className="font-semibold">Growing Every Year</div>
                  <div className="text-sm text-muted-foreground">30% annual growth in passengers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Our Core Values</h2>
            <p className="mt-3 text-pretty text-muted-foreground">Principles that guide us in everything we do</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="p-6 text-center transition-all hover:shadow-lg">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Our Journey</h2>
            <p className="mt-3 text-pretty text-muted-foreground">Key milestones in our growth story</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {milestones.map((milestone, index) => (
              <Card key={index} className="p-6">
                <div className="mb-3 text-2xl font-bold text-primary">{milestone.year}</div>
                <h3 className="mb-2 font-semibold">{milestone.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{milestone.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Be Part of Our Story</h2>
            <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
              Whether you're looking to travel with us or join our team, we'd love to have you on board
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/book">Book a Trip</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/careers">View Careers</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
