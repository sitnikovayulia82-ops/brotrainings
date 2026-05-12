import { Search, Calendar, Shield, CreditCard } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Select Coach",
    description: "Discover your perfect coach based on your favorite sport, preferred country, and desired city."
  },
  {
    number: "02",
    icon: Calendar,
    title: "Book Training",
    description: "Book offline or online training sessions in advance at your convenient time."
  },
  {
    number: "03",
    icon: Shield,
    title: "Get Insurance",
    description: "Buy optional insurance if you think it's necessary for your training session."
  },
  {
    number: "04",
    icon: CreditCard,
    title: "Pay & Enjoy",
    description: "Pay online or onsite for your training session and enjoy sports without limits!"
  }
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">How It Works</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Start Training in 4 Simple Steps
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-8" />
              )}
              
              <div className="text-center">
                <div className="relative inline-flex items-center justify-center w-24 h-24 mb-6">
                  <div className="absolute inset-0 bg-primary/10 rounded-2xl rotate-6" />
                  <div className="relative w-20 h-20 bg-background rounded-xl flex items-center justify-center border border-border">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-primary-foreground">{step.number}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
