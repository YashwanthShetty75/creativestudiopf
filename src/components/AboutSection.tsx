import AnimatedSection from "./AnimatedSection";

const tools = ["Premiere Pro", "After Effects", "Photoshop", "Illustrator", "PowerPoint", "Canva"];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-[1400px] mx-auto">
        <AnimatedSection>
          <h2
            className="font-display text-foreground"
            style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
          >
            THE CRAFT
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="max-w-3xl mt-8">
            <p className="text-xl md:text-2xl text-foreground/80 font-body font-light leading-relaxed mb-8">
              I bridge the gap between static design and kinetic storytelling. Whether it's a
              high-stakes investor deck or a cinematic brand film, I build visual experiences that
              command attention.
            </p>
            <div className="flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 text-sm font-body text-secondary border-glass bg-muted/50 tracking-wider"
                >
                  #{tool.replace(/\s/g, "")}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AboutSection;
