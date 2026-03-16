import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const testimonials = [
  {
    quote: "Alex transformed our brand story into a cinematic experience. The final video exceeded every expectation.",
    name: "Sarah Chen",
    role: "Marketing Director, TechCorp",
  },
  {
    quote: "Our investor deck went from forgettable to unforgettable. We closed our Series B two weeks later.",
    name: "Marcus Williams",
    role: "CEO, NexGen Robotics",
  },
  {
    quote: "The event posters Alex created generated more buzz than our entire marketing campaign. Pure artistry.",
    name: "Priya Sharma",
    role: "Event Producer, Neon Collective",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-muted/30">
      <div className="max-w-[1400px] mx-auto">
        <AnimatedSection>
          <h2 className="font-display text-foreground" style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}>
            TESTIMONIALS
          </h2>
        </AnimatedSection>

        <div className="mt-12 relative max-w-3xl">
          <Quote className="text-primary/20 w-16 h-16 mb-4" />

          <div className="min-h-[200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-xl md:text-2xl text-foreground/90 font-body font-light leading-relaxed mb-8">
                  "{testimonials[current].quote}"
                </p>
                <p className="font-display text-xl text-primary">{testimonials[current].name}</p>
                <p className="text-muted-foreground font-body text-sm">{testimonials[current].role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex gap-4 mt-10">
            <button
              onClick={prev}
              className="w-12 h-12 border border-border flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 border border-border flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 ml-4">
              {testimonials.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? "bg-primary w-6" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
