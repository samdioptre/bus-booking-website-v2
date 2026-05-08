import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, DollarSign, Briefcase, Users, TrendingUp, Heart, Award, ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Careers - BusGo",
  description: "Join the BusGo team and help us transform the bus travel experience. Explore career opportunities.",
}

export default function CareersPage() {
  const benefits = [
    {
      icon: DollarSign,
      title: "Competitive Salary",
      description: "Industry-leading compensation packages with performance bonuses",
    },
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health insurance and wellness programs",
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Clear advancement paths with training and development opportunities",
    },
    {
      icon: Clock,
      title: "Work-Life Balance",
      description: "Flexible schedules and generous paid time off",
    },
    {
      icon: Users,
      title: "Great Team",
      description: "Collaborative culture with supportive colleagues",
    },
    {
      icon: Award,
      title: "Recognition",
      description: "Employee recognition programs and awards",
    },
  ]

  const openPositions = [
    {
      id: "bus-driver",
      title: "Bus Driver",
      department: "Operations",
      location: "Multiple Locations",
      type: "Full-time",
      salary: "$45,000 - $60,000",
      description: "Experienced driver needed to provide safe and comfortable transportation for our passengers.",
    },
    {
      id: "customer-service",
      title: "Customer Service Representative",
      department: "Support",
      location: "New York, NY",
      type: "Full-time",
      salary: "$35,000 - $45,000",
      description: "Join our customer service team to help travelers with bookings and inquiries.",
    },
    {
      id: "operations-manager",
      title: "Operations Manager",
      department: "Operations",
      location: "Los Angeles, CA",
      type: "Full-time",
      salary: "$70,000 - $90,000",
      description: "Lead our operations team to ensure smooth daily bus services and route management.",
    },
    {
      id: "software-engineer",
      title: "Software Engineer",
      department: "Technology",
      location: "Remote",
      type: "Full-time",
      salary: "$90,000 - $130,000",
      description: "Build and maintain our booking platform and mobile applications.",
    },
    {
      id: "marketing-specialist",
      title: "Marketing Specialist",
      department: "Marketing",
      location: "Chicago, IL",
      type: "Full-time",
      salary: "$55,000 - $75,000",
      description: "Create and execute marketing campaigns to grow our customer base.",
    },
    {
      id: "maintenance-technician",
      title: "Maintenance Technician",
      department: "Maintenance",
      location: "Multiple Locations",
      type: "Full-time",
      salary: "$40,000 - $55,000",
      description: "Maintain and repair our fleet to ensure safety and reliability.",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="border-b border-border bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-balance text-4xl font-bold md:text-5xl">Build Your Career with BusGo</h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground leading-relaxed">
              Join our team of passionate professionals dedicated to transforming bus travel. We're always looking for
              talented individuals to help us grow.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="#positions">
                  View Open Positions
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Why Work with Us?</h2>
            <p className="mt-3 text-pretty text-muted-foreground">Great benefits and opportunities for growth</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card key={index} className="p-6 transition-all hover:shadow-lg">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="positions" className="border-t border-border bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Open Positions</h2>
            <p className="mt-3 text-pretty text-muted-foreground">
              {openPositions.length} opportunities available across different departments
            </p>
          </div>
          <div className="grid gap-6">
            {openPositions.map((position, index) => (
              <Card key={index} className="overflow-hidden transition-all hover:shadow-lg">
                <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto]">
                  <div className="space-y-4">
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-bold">{position.title}</h3>
                        <Badge variant="secondary">{position.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{position.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{position.department}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{position.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{position.salary}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center md:flex-col md:justify-center">
                    <Button size="lg" className="w-full md:w-auto" asChild>
                      <Link href={`/careers/apply?position=${position.id}`}>Apply Now</Link>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Application Process</h2>
            <p className="mt-3 text-pretty text-muted-foreground">Simple steps to join our team</p>
          </div>
          <div className="grid gap-8 md:grid-cols-4">
            {[
              {
                step: "1",
                title: "Apply Online",
                description: "Submit your application and resume through our portal",
              },
              { step: "2", title: "Initial Review", description: "Our HR team reviews your qualifications" },
              { step: "3", title: "Interview", description: "Meet with the hiring team to discuss the role" },
              { step: "4", title: "Join Us", description: "Complete onboarding and start your journey" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  {item.step}
                </div>
                <h3 className="mb-2 font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Don't See the Right Position?</h2>
            <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
              We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future
              opportunities.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/careers/apply">Send General Application</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
