import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Rachel Green",
    location: "Bremen, Germany",
    sport: "Surfing",
    rating: 5,
    image: "/images/testimonials/rachel.jpg",
    text: "Sarah Johnson is patient and encouraging, and has a wealth of knowledge about surfing. I especially appreciate her focus on safety and her attention to detail in teaching proper form and technique. I couldn't have made this much progress without her!"
  },
  {
    name: "Alexander Lee",
    location: "Lyon, France",
    sport: "Boxing",
    rating: 5,
    image: "/images/testimonials/alexander.jpg",
    text: "I never thought I'd have the discipline and determination to stick with boxing, but Robert Davis has changed that for me. He's a dynamic and inspiring coach who knows just how to push me to reach my limits."
  },
  {
    name: "Julia Rodrigues",
    location: "Cardiff, UK",
    sport: "Cycling",
    rating: 5,
    image: "/images/testimonials/julia.jpg",
    text: "I've been lucky enough to have Sarah Brown as my bike coach for the past six months and the results have been incredible. Her personalized training plans have been effective in helping me reach my goals."
  }
]

export function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">Testimonials</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground text-balance">
            What Our Trainees Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.name}
              className="bg-background rounded-2xl p-6 border border-border hover:border-primary/50 transition-colors relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20" />
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                &quot;{testimonial.text}&quot;
              </p>
              
              <div className="flex items-center gap-3">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.location} • {testimonial.sport}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
