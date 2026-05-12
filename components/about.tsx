import { Trophy, Users, Globe, Shield } from "lucide-react"

const features = [
  {
    icon: Trophy,
    title: "Expert Coaches",
    description: "All our coaches are certified professionals with years of experience in their respective sports."
  },
  {
    icon: Users,
    title: "Personalized Training",
    description: "Get customized training plans tailored to your skill level, goals, and schedule."
  },
  {
    icon: Globe,
    title: "Train Anywhere",
    description: "Find coaches in over 30 countries. Never sacrifice your passion for sports while traveling."
  },
  {
    icon: Shield,
    title: "Insured Sessions",
    description: "Optional insurance coverage for your training sessions for complete peace of mind."
  }
]

export function About() {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">About Bro</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground text-balance">
            The Ultimate Sports Training Platform
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover the ultimate sports experience with our seamless and intuitive platform. 
            Find and reserve the perfect sports training sessions for all your favorite activities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.title}
              className="bg-background rounded-2xl p-6 border border-border hover:border-primary/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
