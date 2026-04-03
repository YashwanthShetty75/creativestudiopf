import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { supabase } from "@/integrations/supabase/client";
import { Play } from "lucide-react";

import projectVideo from "@/assets/project-video.jpg";
import projectPpt from "@/assets/project-ppt.jpg";
import projectPoster from "@/assets/project-poster.jpg";
import projectVideo2 from "@/assets/project-video2.jpg";
import projectPpt2 from "@/assets/project-ppt2.jpg";
import projectPlaeto from "@/assets/project-plaeto.png";

type Category = "all" | "video" | "ppt" | "design";

const filters: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Video", value: "video" },
  { label: "PPT", value: "ppt" },
  { label: "Design", value: "design" },
];

interface ProjectItem {
  image?: string;
  title: string;
  category: "video" | "ppt" | "design";
  tag: string;
  tagColor: string;
  videoUrl?: string;
}

// Static projects (existing work)
const staticProjects: ProjectItem[] = [
  { image: projectVideo, title: "Urban Motion 2024", category: "video", tag: "Video", tagColor: "text-primary", videoUrl: "/videos/clipchamp-edit.mp4" },
  { image: projectPpt, title: "TechCorp Series B Deck", category: "ppt", tag: "PowerPoint", tagColor: "text-secondary" },
  { image: projectPoster, title: "Cyberpunk Event Poster", category: "design", tag: "Graphic Design", tagColor: "text-primary" },
  { image: projectVideo2, title: "Mountain Documentary", category: "video", tag: "Video", tagColor: "text-primary", videoUrl: "/videos/clipchamp-edit2.mp4" },
  { image: projectPpt2, title: "StartUp Pitch Deck", category: "ppt", tag: "PowerPoint", tagColor: "text-secondary" },
  { image: projectPlaeto, title: "Plaeto Shoes Ad Poster", category: "design", tag: "Graphic Design", tagColor: "text-primary" },
];

const PortfolioSection = () => {
  const [active, setActive] = useState<Category>("all");
  const [dbProjects, setDbProjects] = useState<ProjectItem[]>([]);
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const [viewingImage, setViewingImage] = useState<string | null>(null);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    const { data } = await supabase
      .from("portfolio_videos")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) {
      const mapped: ProjectItem[] = data.map((v: any) => {
        const { data: urlData } = supabase.storage.from("portfolio-videos").getPublicUrl(v.storage_path);
        return {
          title: v.title,
          category: v.category as "video" | "ppt" | "design",
          tag: v.tag,
          tagColor: "text-primary",
          videoUrl: urlData.publicUrl,
        };
      });
      setDbProjects(mapped);
    }
  };

  const allProjects = [...dbProjects, ...staticProjects];
  const filtered = active === "all" ? allProjects : allProjects.filter((p) => p.category === active);

  const handleClick = (project: ProjectItem) => {
    if (project.category === "video") {
      window.open("https://drive.google.com/drive/folders/1hO6Z-bF7T1FL87SerhxliWNpV6o6kGRF?usp=drive_link", "_blank");
    } else if (project.category === "ppt") {
      window.open("https://drive.google.com/drive/folders/1im3Yf-E9stjZvACXc9XSnGs19mM1nrGx?usp=drive_link", "_blank");
    } else if (project.image) {
      setViewingImage(project.image);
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
                className="group relative aspect-video overflow-hidden border-glass bg-muted transition-colors duration-500 cursor-pointer hover:border-primary"
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                  />
                ) : project.videoUrl ? (
                  <video
                    src={project.videoUrl}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                    muted
                    preload="metadata"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <Play className="text-muted-foreground" size={48} />
                  </div>
                )}

                {project.videoUrl && (
                  <div className="absolute top-4 right-4 bg-primary/80 text-primary-foreground px-3 py-1 text-xs font-body uppercase tracking-wider flex items-center gap-1">
                    <Play size={12} /> Play Video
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

      {/* Video Player Modal */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4"
            onClick={() => setPlayingVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={playingVideo}
                controls
                autoPlay
                className="w-full aspect-video bg-muted"
              />
              <button
                onClick={() => setPlayingVideo(null)}
                className="mt-4 text-muted-foreground hover:text-foreground font-body text-sm transition-colors"
              >
                ✕ Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {viewingImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4"
            onClick={() => setViewingImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-4xl max-h-[90vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={viewingImage}
                alt="Portfolio piece"
                className="max-w-full max-h-[80vh] object-contain"
              />
              <button
                onClick={() => setViewingImage(null)}
                className="mt-4 text-muted-foreground hover:text-foreground font-body text-sm transition-colors"
              >
                ✕ Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PortfolioSection;
