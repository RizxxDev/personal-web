"use client";

import { useRef } from "react";
import { Container } from "../layout/Container";
import { Typography } from "../ui/Typography";
import { TextReveal } from "../animations/TextReveal";
import { FadeIn } from "../animations/FadeIn";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !bgRef.current || !contentRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    tl.to(bgRef.current, {
      yPercent: 30,
      opacity: 0.5,
      ease: "none",
    }, 0)
    .to(contentRef.current, {
      yPercent: 50,
      opacity: 0,
      ease: "none",
    }, 0);

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative h-screen w-full flex flex-col justify-center overflow-hidden bg-[#050505]">
      {/* Noise overlay */}
      <div className="absolute inset-0 z-20 pointer-events-none opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
      
      {/* Cinematic Background */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 scale-110"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-[#080808] to-[#030303] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_var(--tw-gradient-stops))] from-white/[0.03] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,_var(--tw-gradient-stops))] from-white/[0.02] via-transparent to-transparent" />
      </div>

      <Container className="relative z-10 flex flex-col items-center text-center">
        <div ref={contentRef} className="flex flex-col items-center">
          <TextReveal 
            text="Digital Sanctuary"
            as="h1"
            className="font-serif text-5xl md:text-7xl lg:text-9xl font-medium tracking-tighter text-white mb-6 md:mb-10 drop-shadow-2xl"
            delay={3.6}
          />
          <FadeIn delay={4.5} yOffset={20}>
            <Typography variant="body" className="max-w-2xl mx-auto text-white/50 text-sm md:text-base font-light tracking-wide px-4">
              A peaceful space to explore thoughts, memories, and the quiet moments between the noise.
            </Typography>
          </FadeIn>
        </div>
      </Container>
      
      {/* Scroll indicator */}
      <FadeIn delay={5.2} className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-4 text-white/30 hover:text-white/60 transition-colors duration-700 cursor-pointer">
          <span className="text-[9px] tracking-[0.4em] uppercase font-sans">Scroll</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-white/30 to-transparent relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-white/80 animate-scrolldown" />
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
