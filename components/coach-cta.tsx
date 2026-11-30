"use client"

import { useState } from "react"
import { CheckCircle, Send, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const benefits = [
  "Reach thousands of potential clients",
  "Set your own rates and schedule",
  "Get paid securely through our platform",
  "Build your coaching reputation"
]

const sportOptions = [
  "Skiing",
  "Snowboarding",
  "Surfing",
  "Tennis",
  "Golf",
  "Paragliding",
  "Diving",
  "Football",
  "Fitness",
  "Yoga",
  "Swimming",
  "Other"
]

export function CoachCTA() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    sport: "",
    experience: "",
    location: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // ЗАМЕНИТЕ "ВАША_ФОРМА_КОУЧА_ID" на ID из Formspree после регистрации формы "Заявка коуча"
      const response = await fetch("https://formspree.io/f/xwvyywga", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          _subject: "Новая заявка коуча — Bro Trainings"
        })
      })

      if (response.ok) {
        setIsSubmitted(true)
      } else {
        alert("Что-то пошло не так. Попробуйте ещё раз.")
      }
    } catch (error) {
      console.error("Coach form submission error:", error)
      alert("Что-то пошло не так. Попробуйте ещё раз.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="coach-signup" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="text-primary font-semibold uppercase tracking-wider text-sm">For Coaches</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground text-balance">
              Are You a Sports Coach?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Join our platform and connect with athletes worldwide. Share your expertise and grow your coaching business.
            </p>

            <ul className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12 grid grid-cols-3 gap-4">
              <div className="bg-background rounded-xl p-4 text-center border border-border">
                <div className="text-2xl font-bold text-foreground">1000+</div>
                <div className="text-xs text-muted-foreground">Active Coaches</div>
              </div>
              <div className="bg-background rounded-xl p-4 text-center border border-border">
                <div className="text-2xl font-bold text-foreground">50+</div>
                <div className="text-xs text-muted-foreground">Sports</div>
              </div>
              <div className="bg-background rounded-xl p-4 text-center border border-border">
                <div className="text-2xl font-bold text-foreground">30+</div>
                <div className="text-xs text-muted-foreground">Countries</div>
              </div>
            </div>
          </div>

          <div className="bg-background rounded-2xl p-6 sm:p-8 border border-border">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Application Received!
                </h3>
                <p className="text-muted-foreground">
                  We will contact you within 24 hours to schedule a call and discuss the next steps.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Start Your Coach Journey
                </h3>
                <p className="text-muted-foreground mb-6">
                  Fill out the form and we will contact you to schedule a call
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="coach-name">Full Name *</Label>
                    <Input
                      id="coach-name"
                      name="name"
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-card border-border"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="coach-phone">Phone Number *</Label>
                      <Input
                        id="coach-phone"
                        name="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="bg-card border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="coach-email">Email *</Label>
                      <Input
                        id="coach-email"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-card border-border"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="coach-sport">Sport Specialty *</Label>
                      <select
                        id="coach-sport"
                        name="sport"
                        value={formData.sport}
                        onChange={handleChange}
                        required
                        className="flex h-10 w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <option value="" disabled>Select sport</option>
                        {sportOptions.map((sport) => (
                          <option key={sport} value={sport}>{sport}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="coach-experience">Years of Experience *</Label>
                      <select
                        id="coach-experience"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                        className="flex h-10 w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <option value="" disabled>Select experience</option>
                        <option value="1-2">1-2 years</option>
                        <option value="3-5">3-5 years</option>
                        <option value="5-10">5-10 years</option>
                        <option value="10+">10+ years</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="coach-location">Location / City *</Label>
                    <Input
                      id="coach-location"
                      name="location"
                      placeholder="New York, USA"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      className="bg-card border-border"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Application
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting this form, you agree to our{" "}
                    <a href="/terms" target="_blank" className="underline hover:text-foreground">Terms of Service</a>
                    {" "}and{" "}
                    <a href="/privacy" target="_blank" className="underline hover:text-foreground">Privacy Policy</a>
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
