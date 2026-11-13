import AnimatedSection from "./AnimatedSection";
import teamPhoto from "@/assets/experience-team.jpeg.asset.json";
import awardPhoto from "@/assets/experience-award.png.asset.json";

const assetOrigin = "https://creativestudiopf.lovable.app";

const photos = [
  { src: `${assetOrigin}${teamPhoto.url}`, alt: "Yashwanth with colleagues at an event" },
  { src: `${assetOrigin}${awardPhoto.url}`, alt: "Yashwanth receiving a Plaeto award" },
];

const ExperienceSection = () => (
  <section id="expertise" className="section-padding">
    <div className="mx-auto max-w-[1400px]">
      <AnimatedSection>
        <h2 className="font-display text-foreground" style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}>
          EXPERTISE
        </h2>
      </AnimatedSection>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {photos.map((photo, index) => (
          <AnimatedSection key={photo.src} delay={index * 0.15}>
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="aspect-video w-full object-cover"
            />
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;