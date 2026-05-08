"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Upload, FileText, User, Briefcase } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState } from "react"

export default function ApplicationPage() {
  const searchParams = useSearchParams()
  const positionId = searchParams.get("position")
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    position: positionId || "",
    experience: "",
    coverLetter: "",
  })

  const positions = {
    "bus-driver": "Bus Driver",
    "customer-service": "Customer Service Representative",
    "operations-manager": "Operations Manager",
    "software-engineer": "Software Engineer",
    "marketing-specialist": "Marketing Specialist",
    "maintenance-technician": "Maintenance Technician",
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Application submitted:", formData)
    alert("Application submitted successfully! We'll be in touch soon.")
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Section */}
      <section className="border-b border-border bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="mx-auto max-w-3xl">
            <Button variant="ghost" size="sm" asChild className="mb-6">
              <Link href="/careers">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Careers
              </Link>
            </Button>
            <h1 className="text-balance text-4xl font-bold md:text-5xl">Join Our Team</h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground leading-relaxed">
              {positionId
                ? `Apply for the ${positions[positionId as keyof typeof positions]} position`
                : "Submit your application to join the BusGo team"}
            </p>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <Card className="p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <User className="h-6 w-6 text-primary" />
                    Personal Information
                  </h2>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="fullName" className="text-sm font-medium">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="location" className="text-sm font-medium">
                        Current Location *
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        required
                        value={formData.location}
                        onChange={handleInputChange}
                        className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="New York, NY"
                      />
                    </div>
                  </div>
                </div>

                {/* Position Information */}
                <div className="pt-6 border-t border-border">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Briefcase className="h-6 w-6 text-primary" />
                    Position Details
                  </h2>
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label htmlFor="position" className="text-sm font-medium">
                        Position Applying For *
                      </label>
                      <select
                        id="position"
                        name="position"
                        required
                        value={formData.position}
                        onChange={handleInputChange}
                        className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Select a position</option>
                        {Object.entries(positions).map(([id, title]) => (
                          <option key={id} value={id}>
                            {title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="experience" className="text-sm font-medium">
                        Years of Experience *
                      </label>
                      <select
                        id="experience"
                        name="experience"
                        required
                        value={formData.experience}
                        onChange={handleInputChange}
                        className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Select experience level</option>
                        <option value="0-1">0-1 years</option>
                        <option value="1-3">1-3 years</option>
                        <option value="3-5">3-5 years</option>
                        <option value="5-10">5-10 years</option>
                        <option value="10+">10+ years</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Documents */}
                <div className="pt-6 border-t border-border">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <FileText className="h-6 w-6 text-primary" />
                    Documents
                  </h2>
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label htmlFor="resume" className="text-sm font-medium">
                        Resume/CV *
                      </label>
                      <div className="flex items-center gap-4">
                        <Button type="button" variant="outline" className="relative bg-transparent">
                          <Upload className="mr-2 h-4 w-4" />
                          Upload Resume
                          <input
                            type="file"
                            id="resume"
                            accept=".pdf,.doc,.docx"
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            required
                          />
                        </Button>
                        <span className="text-sm text-muted-foreground">PDF, DOC, DOCX (Max 5MB)</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="coverLetter" className="text-sm font-medium">
                        Cover Letter
                      </label>
                      <textarea
                        id="coverLetter"
                        name="coverLetter"
                        rows={6}
                        value={formData.coverLetter}
                        onChange={handleInputChange}
                        className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                        placeholder="Tell us why you're interested in this position and what makes you a great fit..."
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6 border-t border-border flex flex-col sm:flex-row gap-4">
                  <Button type="submit" size="lg" className="flex-1">
                    Submit Application
                  </Button>
                  <Button type="button" variant="outline" size="lg" asChild className="flex-1 bg-transparent">
                    <Link href="/career">Cancel</Link>
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h3 className="text-xl font-bold mb-4">What Happens Next?</h3>
            <div className="space-y-3 text-muted-foreground">
              <p className="leading-relaxed">• Our HR team will review your application within 5-7 business days</p>
              <p className="leading-relaxed">• Qualified candidates will be contacted for an initial phone screening</p>
              <p className="leading-relaxed">
                • Selected applicants will be invited for in-person or virtual interviews
              </p>
              <p className="leading-relaxed">
                • Final candidates may be asked to complete assessments or meet with team members
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
