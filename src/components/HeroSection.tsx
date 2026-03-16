import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative text-center z-10">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-foreground leading-none"
          style={{ fontSize: "clamp(4rem, 15vw, 12rem)" }}
        >
          ALEX RIVERA
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden mt-4"
          style={{ height: "1.2em", fontSize: "clamp(1.5rem, 4vw, 3rem)" }}
        >
          <div className="role-scroll flex flex-col font-display text-primary">
            <span>Video Editor</span>
            <span>PPT Designer</span>
            <span>Graphic Artist</span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-8 text-muted-foreground text-lg font-body max-w-md mx-auto"
        >
          Crafting cinematic visuals & bold presentations that command attention.
        </motion.p>

        <motion.a
          href="#portfolio"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-block mt-10 px-8 py-4 bg-primary text-primary-foreground font-display text-xl tracking-wider hover:tracking-[0.2em] transition-all duration-500 glow-accent"
        >
          VIEW WORK
        </motion.a>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 border-2 border-muted-foreground rounded-full flex justify-center pt-1">
          <div className="w-1 h-2 bg-muted-foreground rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
