import { Video, Monitor, PaintBucket } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const services = [
  {
    icon: Video,
    title: "Video Editing",
    description: "Narrative-driven editing for commercials, social content, and documentaries.",
    accentClass: "text-primary border-t-4 border-primary",
  },
  {
    icon: Monitor,
    title: "PPT Design",
    description: "High-end presentation decks for CEOs, startups, and keynote speakers.",
    accentClass: "text-secondary border-t-4 border-secondary",
  },
  {
    icon: PaintBucket,
    title: "Poster Design",
    description: "Bold, minimalist graphic design for events and digital marketing.",
    accentClass: "text-primary border-t-4 border-primary",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding">
      <div className="max-w-[1400px] mx-auto">
        <AnimatedSection>
          <h2
            className="font-display text-foreground"
            style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
          >
            SERVICES
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {services.map((service, i) => (
            <AnimatedSection key={service.title} delay={0.15 * i}>
              <div className={`bg-muted p-10 ${service.accentClass} hover:translate-y-[-4px] transition-transform duration-500`}>
                <service.icon className="w-10 h-10 mb-6" />
                <h3 className="font-display text-foreground text-2xl mb-3">{service.title}</h3>
                <p className="text-muted-foreground font-body">{service.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
