import { Container } from "../layout/Container";
import { Typography } from "../ui/Typography";
import { TextReveal } from "../animations/TextReveal";
import { FadeIn } from "../animations/FadeIn";
import { Image } from "../ui/Image";

export function AboutSection() {
  return (
    <section id="about" className="py-32 md:py-48 bg-[#050505] relative z-10">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <Image
              src="https://picsum.photos/seed/mountain/800/1000"
              alt="Mountain landscape"
              width={800}
              height={1000}
              parallax={true}
              parallaxSpeed={0.2}
              wrapperClassName="aspect-[3/4] rounded-sm"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="lg:col-span-7 order-1 lg:order-2">
            <FadeIn>
              <Typography variant="caption" className="mb-6 block text-white/40">
                01 — Who I Am
              </Typography>
            </FadeIn>
            
            <TextReveal 
              text="I find clarity in high altitudes and deep silence."
              as="h2"
              className="font-serif text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white/90 mb-10 leading-tight"
            />
            
            <FadeIn delay={0.2} yOffset={30} className="space-y-6">
              <Typography variant="body">
                I am Riziq Fahrezzi. My digital space reflects my physical preferences: 
                uncluttered, intentional, and calm.
              </Typography>
              <Typography variant="body">
                When I am not immersed in technology, you will find me walking through 
                mountain trails, seeking the quiet isolation that nature provides, accompanied 
                by a carefully curated soundtrack of cinematic and orchestral music.
              </Typography>
              <Typography variant="body" className="text-white/40 italic mt-8">
                &quot;There is a certain kind of peace that can only be found when you stop rushing.&quot;
              </Typography>
            </FadeIn>
          </div>
        </div>
      </Container>
    </section>
  );
}
