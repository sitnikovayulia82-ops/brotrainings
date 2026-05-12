"use client"

import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/10" />
      
      {/* Animated background elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-2xl animate-pulse delay-1000" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">1000+ coaches worldwide</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Find Your Perfect{" "}
              <span className="text-primary">Sports Coach</span>
            </h1>
            
            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 text-pretty">
              Discover the ultimate sports experience with our seamless platform. 
              Find and book training sessions for tennis, skiing, surfing, paragliding, and 50+ sports.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2" asChild>
                <Link href="#signup">
                  Start Free Training
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 border-border text-foreground hover:bg-card">
                <Play className="w-4 h-4" />
                Watch How It Works
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-8 justify-center lg:justify-start">
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">1000+</div>
                <div className="text-sm text-muted-foreground">Coaches</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">50+</div>
                <div className="text-sm text-muted-foreground">Sports</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">30+</div>
                <div className="text-sm text-muted-foreground">Countries</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Main card */}
              <div className="absolute top-0 right-0 w-72 h-80 bg-card rounded-2xl border border-border p-4 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="w-full h-40 relative rounded-xl overflow-hidden mb-4">
                  <img src="/images/sports/skiing.jpg" alt="Skiing" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
                </div>
                <div className="space-y-2">
                  <div className="h-4 w-3/4 bg-muted rounded" />
                  <div className="h-3 w-1/2 bg-muted rounded" />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/20 rounded-full" />
                  <div className="space-y-1">
                    <div className="h-3 w-20 bg-muted rounded" />
                    <div className="h-2 w-16 bg-muted rounded" />
                  </div>
                </div>
              </div>
              
              {/* Secondary card */}
              <div className="absolute bottom-0 left-0 w-64 h-72 bg-card rounded-2xl border border-border p-4 shadow-2xl transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                <div className="w-full h-32 relative rounded-xl overflow-hidden mb-4">
                  <img src="/images/sports/surfing.jpg" alt="Surfing" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-accent/20 mix-blend-multiply" />
                </div>
                <div className="space-y-2">
                  <div className="h-4 w-2/3 bg-muted rounded" />
                  <div className="h-3 w-1/2 bg-muted rounded" />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-primary font-semibold">$35/hour</span>
                  <Button size="sm" className="bg-primary text-primary-foreground">Book</Button>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-2 rounded-full font-semibold shadow-lg">
                ⭐ 4.9 Rating
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground">Scroll to explore</span>
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
