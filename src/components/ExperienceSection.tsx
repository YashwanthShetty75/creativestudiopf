import AnimatedSection from "./AnimatedSection";
import teamPhoto from "@/assets/experience-team.jpeg.asset.json";
import awardPhoto from "@/assets/experience-award.png.asset.json";

const assetOrigin = "https://creativestudiopf.lovable.app";

const photos = [
  { src: `${assetOrigin}${teamPhoto.url}`, alt: "Yashwanth with colleagues at an event" },
  { src: `${assetOrigin}${awardPhoto.url}`, alt: "Yashwanth receiving a Plaeto award" },
];

const ExperienceSection = () => (
  <section id="expertise" className="section-padding scroll-mt-24">
    <div className="mx-auto max-w-[1400px]">
      <AnimatedSection>
        <h2 className="font-display text-foreground" style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}>
          EXPERTISE
        </h2>
      </AnimatedSection>

      <div className="mt-10">
        <AnimatedSection>
          <h3 className="font-display text-foreground" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            PLAETO
          </h3>
        </AnimatedSection>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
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

        <AnimatedSection delay={0.3}>
          <div className="mt-8 max-w-4xl border-l-2 border-primary pl-6 md:pl-8">
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
            My first fellowship at Plaeto was a great opportunity that gave me valuable exposure to marketing in the era of AI. Starting with our first day, I was full of excitement as I met my fellow teammates. Interestingly, we were the youngest among the participants. One thing I expected from this fellowship was practical knowledge that could be applied to real-life situations.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground md:text-xl">
            Our main objective was to create a social media post or a video that defined the word “Comfort.” To understand our target audience better, we interviewed customers and created a Google Form to make the process easier. We received numerous responses from parents, which helped us gain better insights into their expectations.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground md:text-xl">
            Throughout this experience, my communication and presentation skills improved, and I developed a broader understanding of marketing. Overall, I would say that this fellowship gave me valuable exposure to marketing and helped me understand how it works behind the scenes, making it a great learning experience.
          </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default ExperienceSection;