"use client"

import { Sparkles, Home, Droplet, Wind } from "lucide-react"
import { useState, useEffect } from "react"

const servicesList = [
  {
    icon: Home,
    title: "Full Home Cleaning",
    description: "Comprehensive cleaning of every room in your home with attention to detail.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Droplet,
    title: "Deep Cleaning",
    description: "Professional deep cleaning that eliminates dirt, dust, and allergens.",
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    icon: Wind,
    title: "Window & Carpet",
    description: "Specialized cleaning for windows, carpets, and upholstery.",
    color: "bg-teal-100 text-teal-600",
  },
  {
    icon: Sparkles,
    title: "Move-In/Out Cleaning",
    description: "Perfect for new residents or before moving out of your property.",
    color: "bg-emerald-100 text-emerald-600",
  },
]

export default function Services() {
  const [visibleIndex, setVisibleIndex] = useState<number | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setVisibleIndex(0), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We offer a range of professional cleaning services tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {servicesList.map((service, index) => {
            const Icon = service.icon
            const isVisible = visibleIndex !== null && index <= visibleIndex

            return (
              <div
                key={index}
                className={`group p-8 bg-card rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-500 transform ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                onMouseEnter={() => setVisibleIndex(index)}
              >
                <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-4 ${service.color}`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <a
                  href="#"
                  className="text-primary font-medium hover:gap-2 flex items-center transition-all group-hover:translate-x-1"
                >
                  Learn more →
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
