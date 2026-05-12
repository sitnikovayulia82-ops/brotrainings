import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Sports } from "@/components/sports"
import { HowItWorks } from "@/components/how-it-works"
import { Coaches } from "@/components/coaches"
import { Testimonials } from "@/components/testimonials"
import { SignupForm } from "@/components/signup-form"
import { CoachCTA } from "@/components/coach-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Sports />
      <HowItWorks />
      <Coaches />
      <Testimonials />
      <SignupForm />
      <CoachCTA />
      <Footer />
    </main>
  )
}
