"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"

const sportOptions = [
  "Skiing",
  "Surfing", 
  "Paragliding",
  "Canoeing",
  "Football",
  "Tennis",
  "Boxing",
  "Diving",
  "Other"
]

export function SignupForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedSport, setSelectedSport] = useState("")
  const sportSelectRef = useRef<HTMLSelectElement>(null)

  useEffect(() => {
    const handleSelectSport = (e: CustomEvent<string>) => {
      setSelectedSport(e.detail)
      // Focus on sport field briefly to show user it was selected
      if (sportSelectRef.current) {
        sportSelectRef.current.focus()
      }
    }

    window.addEventListener('selectSport', handleSelectSport as EventListener)
    return () => {
      window.removeEventListener('selectSport', handleSelectSport as EventListener)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    
    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())

    try {
      // ЗАМЕНИТЕ "ВАША_ФОРМА_ID" на ID из Formspree после регистрации формы "Заявка клиента"
      const response = await fetch("https://formspree.io/f/xojrrpow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...data,
          _subject: "Новая заявка на тренировку — Bro Trainings"
        })
      })

      if (response.ok) {
        setIsSubmitted(true)
      } else {
        alert("Что-то пошло не так. Попробуйте ещё раз.")
      }
    } catch (error) {
      console.error("Form submission error:", error)
      alert("Что-то пошло не так. Попробуйте ещё раз.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="signup" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl opacity-50" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-card rounded-3xl border border-border p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Limited Time Offer</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
              Get Your First Training Free
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-pretty">
              Submit this form and get hand-picked coach selections plus your first training session completely free!
            </p>
          </div>

          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Thank You!</h3>
              <p className="text-muted-foreground">
                Check your email for hand-picked coach selections and booking instructions.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name
                  </label>
                  <Input 
                    id="name"
                    name="name"
                    type="text"
                    placeholder="John Smith"
                    required
                    className="bg-background border-border focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <Input 
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    className="bg-background border-border focus:border-primary"
                  />
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="sport" className="block text-sm font-medium text-foreground mb-2">
                    Preferred Sport
                  </label>
                  <select
                    ref={sportSelectRef}
                    id="sport"
                    name="sport"
                    value={selectedSport}
                    onChange={(e) => setSelectedSport(e.target.value)}
                    required
                    className="w-full h-10 px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary"
                  >
                    <option value="" disabled>Select a sport</option>
                    {sportOptions.map((sport) => (
                      <option key={sport} value={sport}>{sport}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-foreground mb-2">
                    Location
                  </label>
                  <Input 
                    id="location"
                    name="location"
                    type="text"
                    placeholder="City, Country"
                    required
                    className="bg-background border-border focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-foreground mb-2">
                  Experience Level
                </label>
                <Input 
                  id="experience"
                  name="experience"
                  type="text"
                  placeholder="Beginner / Intermediate / Advanced"
                  className="bg-background border-border focus:border-primary"
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  "Submitting..."
                ) : (
                  <>
                    Claim Your Free Training
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                By submitting, you agree to receive emails from Bro Trainings. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
