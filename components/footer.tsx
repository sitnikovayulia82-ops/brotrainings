import Link from "next/link"
import { Mail, MapPin, Instagram, Facebook, Linkedin } from "lucide-react"

const footerLinks = {
  Platform: [
    { label: "Find Coaches", href: "/#sports" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Pricing", href: "/#signup" },
    { label: "Become a Coach", href: "/#coach-signup" }
  ],
  Sports: [
    { label: "Skiing", href: "/#sports" },
    { label: "Surfing", href: "/#sports" },
    { label: "Football", href: "/#sports" },
    { label: "All Sports", href: "/#sports" }
  ],
  Company: [
    { label: "About Us", href: "/#about" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" }
  ]
}

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/brotrainings", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/share/1E8CzKdxHc/", label: "Facebook" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/brotrainings/", label: "LinkedIn" }
]

export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center mb-4">
              <img 
                src="/images/logo_transparent.png" 
                alt="Bro Trainings" 
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs mb-6">
              The ultimate platform to find and book sports training sessions with expert coaches worldwide.
            </p>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <a href="mailto:welcome@brotrainings.com" className="hover:text-foreground transition-colors">
                  welcome@brotrainings.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>Worldwide</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-foreground mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024–2025 Bro Trainings Inc. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a 
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-card rounded-full flex items-center justify-center border border-border hover:border-primary/50 hover:bg-primary/10 transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4 text-muted-foreground" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
