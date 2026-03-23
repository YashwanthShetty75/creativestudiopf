import { Mail } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-[1400px] mx-auto">
        <AnimatedSection>
          <h2 className="font-display text-foreground" style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}>
            GET IN TOUCH
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="mt-12 flex flex-col items-start gap-6">
            <p className="text-xl text-foreground/80 font-body font-light">
              Ready to start your next project? Reach out via email.
            </p>
            <a
              href="mailto:yashwanthshetty102010@gmail.com"
              className="flex items-center gap-3 text-primary hover:text-primary/80 font-body text-2xl transition-colors duration-300"
            >
              <Mail size={28} />
              yashwanthshetty102010@gmail.com
            </a>
          </div>
        </AnimatedSection>
      </div>

      {/* Footer */}
      <div className="max-w-[1400px] mx-auto mt-[15vh] pt-8 border-t border-border">
        <p className="text-muted-foreground font-body text-sm">
          © 2026 Yashwanth S. All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
