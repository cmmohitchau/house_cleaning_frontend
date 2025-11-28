

import { ArrowRight, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 pt-24 pb-20">
      {/* Animated background elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-[600px]">
          {/* Left Content */}
          <div
            className={`transition-all duration-1000 transform ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full mb-6">
              <Sparkles size={16} className="text-primary" />
              <span className="text-sm text-primary font-medium">Professional Cleaning Solutions</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
              Your Home Deserves to
              <span className="text-primary"> Shine</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Professional house cleaning that transforms your space. Fast, reliable, and eco-friendly solutions for
              busy families.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => navigate("/bookings")} className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all transform hover:scale-105 flex items-center gap-2 font-medium">
                Book Your Cleaning
                <ArrowRight size={20} />
              </button>
              <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition-all font-medium">
                View Services
              </button>
            </div>

            <div className="flex gap-6 mt-12 pt-8 border-t border-border">
              <div>
                <p className="text-2xl font-bold text-primary">5000+</p>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">98%</p>
                <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">24/7</p>
                <p className="text-sm text-muted-foreground">Support Available</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div
            className={`transition-all duration-1000 transform ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl" />
              <img
                src="/professional-cleaning-service-happy-family-clean-h.jpg"
                alt="Professional cleaning service"
                className="relative w-full rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-background border-2 border-primary rounded-xl p-4 shadow-lg">
                <p className="text-sm font-semibold text-foreground">✓ Trusted by 5000+ families</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
