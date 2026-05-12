import { Star, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const coaches = [
  {
    name: "Noah Miller",
    specialty: "Snowboarding Coach",
    location: "Alps, Europe",
    rating: 4.9,
    reviews: 127,
    quote: "As a snowboarding coach, I have extensive knowledge and experience. I completed instructor training with BASI and provide training in the Alps for any age trainees.",
    gradient: "from-blue-500/30 to-cyan-500/30",
    image: "/images/coaches/noah.jpg"
  },
  {
    name: "Paolo Menza",
    specialty: "Football Coach",
    location: "Milan, Italy",
    rating: 4.8,
    reviews: 89,
    quote: "I help youth players reach their full potential and achieve their goals, whether it's improving overall performance or preparing for the game.",
    gradient: "from-green-500/30 to-emerald-500/30",
    image: "/images/coaches/paolo.jpg"
  },
  {
    name: "Sarah Brown",
    specialty: "Cycling Coach",
    location: "Cardiff, UK",
    rating: 5.0,
    reviews: 156,
    quote: "My personalized training plans have been effective in helping cyclists reach their goals. Let's work together to achieve your cycling dreams!",
    gradient: "from-amber-500/30 to-orange-500/30",
    image: "/images/coaches/sarah.jpg"
  }
]

export function Coaches() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">Our Coaches</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Meet Our Expert Trainers
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Our platform hosts over 1000 certified coaches across 50+ sports disciplines worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {coaches.map((coach) => (
            <div 
              key={coach.name}
              className="bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-all group"
            >
              <div className={`h-32 bg-gradient-to-br ${coach.gradient}`} />
              <div className="p-6 -mt-12">
                <div className="w-20 h-20 bg-muted rounded-2xl border-4 border-card overflow-hidden mb-4">
                  <img 
                    src={coach.image} 
                    alt={coach.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground">{coach.name}</h3>
                <p className="text-primary font-medium text-sm">{coach.specialty}</p>
                
                <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {coach.location}
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="font-semibold text-foreground">{coach.rating}</span>
                  </div>
                  <span className="text-muted-foreground text-sm">({coach.reviews} reviews)</span>
                </div>
                
                <p className="mt-4 text-muted-foreground text-sm line-clamp-3">&quot;{coach.quote}&quot;</p>
                
                <Button className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
                  View Profile
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
