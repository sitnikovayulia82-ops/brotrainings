"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const sports = [
  {
    name: "Skiing",
    price: "$35",
    unit: "hour",
    gradient: "from-blue-500/20 to-cyan-500/20",
    image: "/images/sports/skiing.jpg"
  },
  {
    name: "Surfing",
    price: "$60",
    unit: "hour",
    gradient: "from-teal-500/20 to-emerald-500/20",
    image: "/images/sports/surfing.jpg"
  },
  {
    name: "Paragliding",
    price: "$250",
    unit: "day",
    gradient: "from-orange-500/20 to-amber-500/20",
    image: "/images/sports/paragliding.jpg"
  },
  {
    name: "Canoeing",
    price: "$30",
    unit: "hour",
    gradient: "from-sky-500/20 to-blue-500/20",
    image: "/images/sports/canoeing.jpg"
  },
  {
    name: "Football",
    price: "$40",
    unit: "hour",
    gradient: "from-green-500/20 to-emerald-500/20",
    image: "/images/sports/football.jpg"
  },
  {
    name: "Tennis",
    price: "$45",
    unit: "hour",
    gradient: "from-yellow-500/20 to-lime-500/20",
    image: "/images/sports/tennis.jpg"
  },
  {
    name: "Boxing",
    price: "$50",
    unit: "hour",
    gradient: "from-red-500/20 to-rose-500/20",
    image: "/images/sports/boxing.jpg"
  },
  {
    name: "Diving",
    price: "$80",
    unit: "session",
    gradient: "from-indigo-500/20 to-blue-500/20",
    image: "/images/sports/diving.jpg"
  }
]

export function Sports() {
  return (
    <section id="sports" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">Popular Sports</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Take Your Training to the Next Level
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Whether you&apos;re a seasoned athlete or just starting out, find coaches for over 50 sports disciplines.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sports.map((sport) => (
            <Link 
              key={sport.name}
              href={`#signup?sport=${encodeURIComponent(sport.name)}`}
              onClick={(e) => {
                e.preventDefault()
                const signupSection = document.getElementById('signup')
                if (signupSection) {
                  signupSection.scrollIntoView({ behavior: 'smooth' })
                  // Dispatch custom event with selected sport
                  window.dispatchEvent(new CustomEvent('selectSport', { detail: sport.name }))
                }
              }}
              className="group bg-card rounded-2xl border border-border hover:border-primary/50 overflow-hidden transition-all hover:shadow-xl hover:shadow-primary/5 cursor-pointer block"
            >
              <div className="h-40 relative overflow-hidden">
                <img 
                  src={sport.image} 
                  alt={sport.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${sport.gradient} mix-blend-multiply opacity-60`} />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg text-foreground">{sport.name}</h3>
                <p className="text-muted-foreground text-sm mt-1">Price from:</p>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-2xl font-bold text-primary">{sport.price}</span>
                  <span className="text-muted-foreground text-sm">/{sport.unit}</span>
                </div>
                <div className="mt-3 flex items-center gap-1 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Book now <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2" asChild>
            <Link href="#signup">
              Explore All Sports
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
