
import { ArrowRight } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function CTA() {
    const navigate = useNavigate();
  return (
    <section className="py-20 bg-linear-to-r from-primary to-primary/80 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
          Ready for a Cleaner Home?
        </h2>

        <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Book your first cleaning today and experience the SparkClean difference. New customers get 15% off their first
          service!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => navigate("/bookings")} className="px-8 py-4 bg-primary-foreground text-primary rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2">
            Book Your Cleaning Now
            <ArrowRight size={20} />
          </button>

          <button className="px-8 py-4 border-2 border-primary-foreground text-primary-foreground rounded-lg font-semibold hover:bg-white/10 transition-all">
            Schedule a Call
          </button>
        </div>

        <p className="text-primary-foreground/70 text-sm mt-8">No commitment required. Cancel anytime.</p>
      </div>
    </section>
  )
}
