
import { Check } from "lucide-react"

const plans = [
  {
    name: "One-Time Clean",
    price: "$149",
    description: "Perfect for a fresh start",
    features: ["Full home cleaning", "Up to 3 bedrooms", "Professional team", "Eco-friendly products"],
    highlighted: false,
  },
  {
    name: "Weekly Plan",
    price: "$199",
    description: "Per week • Most popular",
    features: [
      "Weekly cleaning service",
      "Dedicated team",
      "Custom cleaning schedule",
      "Eco-friendly products",
      "Priority scheduling",
      " 24/7 support",
    ],
    highlighted: true,
  },
  {
    name: "Bi-Weekly Plan",
    price: "$99",
    description: "Per visit • Best value",
    features: [
      "Bi-weekly service",
      "Full home coverage",
      "Flexibility to adjust",
      "Eco-friendly products",
      "Phone support",
    ],
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No hidden fees. Choose the plan that fits your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-2xl scale-105"
                  : "bg-background border border-border hover:border-primary"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold">
                  Popular
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-6 ${plan.highlighted ? "opacity-90" : "text-muted-foreground"}`}>
                {plan.description}
              </p>

              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
              </div>

              <button
                className={`w-full py-3 rounded-lg font-semibold mb-8 transition-all hover:scale-105 ${
                  plan.highlighted
                    ? "bg-primary-foreground text-primary"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                Get Started
              </button>

              <div className="space-y-4">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check size={20} className="flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
