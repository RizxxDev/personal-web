import { Container } from "../layout/Container";
import { Typography } from "../ui/Typography";
import { TextReveal } from "../animations/TextReveal";
import { FadeIn } from "../animations/FadeIn";
import { Image } from "../ui/Image";

export function GallerySection() {
  const images = [
    { src: "https://picsum.photos/seed/fog/800/1200", alt: "Foggy morning", aspect: "aspect-[2/3]" },
    { src: "https://picsum.photos/seed/trees/1000/800", alt: "Deep forest", aspect: "aspect-[5/4]", marginTop: "md:mt-32" },
    { src: "https://picsum.photos/seed/stone/800/800", alt: "Stone textures", aspect: "aspect-square" },
  ];

  return (
    <section id="gallery" className="py-32 md:py-48 bg-[#0a0a0a]">
      <Container>
        <div className="flex flex-col items-center text-center mb-24">
          <FadeIn>
            <Typography variant="caption" className="mb-4 block text-white/40">
              02 — Memories
            </Typography>
          </FadeIn>
          <TextReveal 
            text="Captured Moments"
            as="h2"
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white/90"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {images.map((img, i) => (
            <div key={i} className={`w-full ${img.marginTop || ''}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                wrapperClassName={`${img.aspect} w-full rounded-sm`}
                parallax={true}
                parallaxSpeed={0.15}
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
