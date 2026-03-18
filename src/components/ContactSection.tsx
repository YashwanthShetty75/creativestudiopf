import { useState } from "react";
import { Instagram, Linkedin, Globe } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { toast } from "sonner";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! I'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-[1400px] mx-auto">
        <AnimatedSection>
          <h2 className="font-display text-foreground" style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}>
            GET IN TOUCH
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-12">
          <AnimatedSection delay={0.2}>
            <p className="text-xl text-foreground/80 font-body font-light mb-8">
              Ready to start your next project? Let's build something unforgettable.
            </p>
            <div className="flex gap-5 text-2xl">
              <a href="https://www.instagram.com/all_editz75?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors duration-300" aria-label="Instagram">
                <Instagram />
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors duration-300" aria-label="LinkedIn">
                <Linkedin />
              </a>
              <a href="#" className="text-foreground hover:text-secondary transition-colors duration-300" aria-label="Behance">
                <Globe />
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-muted border border-border p-4 text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-300"
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-muted border border-border p-4 text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-300"
              />
              <textarea
                rows={5}
                placeholder="Message"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-muted border border-border p-4 text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-300 resize-none"
              />
              <button
                type="submit"
                className="bg-primary text-primary-foreground font-display text-xl py-4 px-8 tracking-wider hover:tracking-[0.2em] transition-all duration-500 glow-accent self-start"
              >
                SEND MESSAGE
              </button>
            </form>
          </AnimatedSection>
        </div>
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
