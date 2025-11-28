"use client"

import { Shield, Leaf, Clock, Users } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Certified & Insured",
    description: "All team members are thoroughly vetted and insured for your peace of mind.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "We use environmentally safe cleaning products that are safe for families and pets.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Choose from one-time, weekly, bi-weekly, or monthly cleaning services.",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    description: "Same professional team on every visit for consistency and quality care.",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Why Choose Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Industry-leading cleaning services with unmatched reliability and care
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <div
                key={index}
                className="p-8 bg-background rounded-xl border border-border hover:border-primary transition-all duration-300 hover:shadow-md group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <Icon size={24} className="text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
