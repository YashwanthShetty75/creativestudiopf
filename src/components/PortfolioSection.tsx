import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

import projectVideo from "@/assets/project-video.jpg";
import projectPpt from "@/assets/project-ppt.jpg";
import projectPoster from "@/assets/project-poster.jpg";
import projectVideo2 from "@/assets/project-video2.jpg";
import projectPpt2 from "@/assets/project-ppt2.jpg";

type Category = "all" | "video" | "ppt" | "design";

const filters: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Video", value: "video" },
  { label: "PPT", value: "ppt" },
  { label: "Design", value: "design" },
];

const projects = [
  { image: projectVideo, title: "Urban Motion 2024", category: "video" as const, tag: "Video", tagColor: "text-primary", videoUrl: "/videos/clipchamp-edit.mp4" },
  { image: projectPpt, title: "TechCorp Series B Deck", category: "ppt" as const, tag: "PowerPoint", tagColor: "text-secondary" },
  { image: projectPoster, title: "Cyberpunk Event Poster", category: "design" as const, tag: "Graphic Design", tagColor: "text-primary" },
  { image: projectVideo2, title: "Mountain Documentary", category: "video" as const, tag: "Video", tagColor: "text-primary", videoUrl: "/videos/clipchamp-edit2.mp4" },
  { image: projectPpt2, title: "StartUp Pitch Deck", category: "ppt" as const, tag: "PowerPoint", tagColor: "text-secondary" },
];

const PortfolioSection = () => {
  const [active, setActive] = useState<Category>("all");

  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  const handleClick = (project: typeof projects[0]) => {
    if ('videoUrl' in project && project.videoUrl) {
      window.open(project.videoUrl, "_blank");
    }
  };

  return (
    <section id="portfolio" className="section-padding">
      <div className="max-w-[1400px] mx-auto">
        <AnimatedSection>
          <h2 className="font-display text-foreground" style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}>
            SELECTED WORK
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="flex gap-4 mt-8 mb-12 flex-wrap">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActive(f.value)}
                className={`px-6 py-3 font-body text-sm uppercase tracking-wider border transition-all duration-300 ${
                  active === f.value
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-foreground border-border hover:border-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => handleClick(project)}
                className={`group relative aspect-video overflow-hidden border-glass bg-muted transition-colors duration-500 ${
                  'videoUrl' in project && project.videoUrl ? 'cursor-pointer hover:border-primary' : 'hover:border-primary cursor-default'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                />
                {'videoUrl' in project && project.videoUrl && (
                  <div className="absolute top-4 right-4 bg-primary/80 text-primary-foreground px-3 py-1 text-xs font-body uppercase tracking-wider">
                    ▶ Play Video
                  </div>
                )}
                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-background to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className={`text-sm font-body ${project.tagColor}`}>{project.tag}</span>
                  <h3 className="font-display text-foreground text-xl mt-1">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
