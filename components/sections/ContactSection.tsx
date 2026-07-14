import { Container } from "../layout/Container";
import { Typography } from "../ui/Typography";
import { TextReveal } from "../animations/TextReveal";
import { FadeIn } from "../animations/FadeIn";

export function ContactSection() {
  return (
    <section id="contact" className="py-32 md:py-48 bg-[#050505]">
      <Container>
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <FadeIn>
            <Typography variant="caption" className="mb-8 block text-white/40">
              05 — Connection
            </Typography>
          </FadeIn>
          
          <TextReveal 
            text="Let's create something meaningful."
            as="h2"
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight text-white/90 mb-12"
          />
          
          <FadeIn delay={0.2}>
            <a 
              href="mailto:hello@riziq.com" 
              className="inline-block font-serif text-2xl md:text-4xl text-white/60 hover:text-white transition-colors duration-500 border-b border-white/20 hover:border-white pb-2"
            >
              hello@riziq.com
            </a>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
