"use client";

import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Container } from "../layout/Container";
import { Typography } from "../ui/Typography";
import { TextReveal } from "../animations/TextReveal";
import { FadeIn } from "../animations/FadeIn";
import { Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";

const PLAYLIST = [
  {
    id: 1,
    title: "Midnight Mountains",
    genre: "Dream Pop • Instrumental",
    duration: "04:32",
    coverGradient: "from-blue-900/40 to-emerald-900/40",
    audioSrc: "", // For future use
  },
  {
    id: 2,
    title: "Neon Echoes",
    genre: "Synthwave • Retro",
    duration: "03:45",
    coverGradient: "from-purple-900/40 to-pink-900/40",
    audioSrc: "",
  },
  {
    id: 3,
    title: "Silent Orbit",
    genre: "Ambient • Space",
    duration: "05:12",
    coverGradient: "from-gray-900/40 to-indigo-900/40",
    audioSrc: "",
  }
];

export function MusicSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const { contextSafe } = useGSAP();

  const currentSong = PLAYLIST[currentIndex];

  const handleNext = contextSafe(() => {
    if (!playerRef.current || isAnimating) return;
    setIsAnimating(true);
    
    gsap.to(playerRef.current, {
      x: -50,
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => {
        setCurrentIndex((prev) => (prev + 1) % PLAYLIST.length);
        setIsPlaying(false);
        gsap.fromTo(playerRef.current, 
          { x: 50, opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.4, ease: "power3.out", onComplete: () => setIsAnimating(false) }
        );
      }
    });
  });

  const handlePrev = contextSafe(() => {
    if (!playerRef.current || isAnimating) return;
    setIsAnimating(true);
    
    gsap.to(playerRef.current, {
      x: 50,
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => {
        setCurrentIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
        setIsPlaying(false);
        gsap.fromTo(playerRef.current, 
          { x: -50, opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.4, ease: "power3.out", onComplete: () => setIsAnimating(false) }
        );
      }
    });
  });

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    // Future audio implementation:
    // if (isPlaying) audioRef.current?.pause();
    // else audioRef.current?.play();
  };

  return (
    <section id="music" className="py-32 md:py-48 bg-[#111]">
      <Container>
        <div className="max-w-4xl mx-auto text-center mb-24">
          <FadeIn>
            <Typography variant="caption" className="mb-4 block text-white/40">
              03 — Soundscapes
            </Typography>
          </FadeIn>
          <TextReveal 
            text="The Soundtrack of Solitude"
            as="h2"
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white/90 mb-8"
          />
          <FadeIn delay={0.2}>
            <Typography variant="body" className="max-w-2xl mx-auto text-white/60">
              Music is the emotional architecture of my daily life. A curated blend of dream pop, 
              orchestral arrangements, and cinematic scores that set the tone for deep focus.
            </Typography>
          </FadeIn>
        </div>

        {/* Custom Spotify-like Player UI */}
        <FadeIn delay={0.4} yOffset={40}>
          <div className="relative max-w-3xl mx-auto flex items-center justify-center gap-4 md:gap-8 px-4">
            
            {/* Previous Button */}
            <button 
              onClick={handlePrev}
              className="p-3 md:p-4 rounded-full border border-white/10 text-white/50 hover:text-white hover:bg-white/10 hover:scale-105 active:scale-95 transition-all hidden sm:block bg-white/5 backdrop-blur-md"
              aria-label="Previous song"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            <div ref={playerRef} className="w-full max-w-md p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl relative">
              
              {/* Mobile nav buttons */}
              <button 
                onClick={handlePrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:hidden p-2 rounded-full bg-[#222] border border-white/10 text-white/70 hover:text-white z-10 shadow-xl"
                aria-label="Previous song"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={handleNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:hidden p-2 rounded-full bg-[#222] border border-white/10 text-white/70 hover:text-white z-10 shadow-xl"
                aria-label="Next song"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="aspect-square bg-[#222] rounded-xl mb-6 overflow-hidden relative group">
                <div className={`absolute inset-0 bg-gradient-to-tr ${currentSong.coverGradient} mix-blend-overlay transition-colors duration-700`} />
                {/* Minimal geometric cover art */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <button 
                    onClick={togglePlay}
                    className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-500 shadow-xl"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6 pl-1" />
                    )}
                  </button>
                </div>
              </div>
              
              <div className="text-center space-y-1 mb-6">
                <Typography variant="h4" className="text-white text-lg transition-all">{currentSong.title}</Typography>
                <Typography variant="body" className="text-sm text-white/50">{currentSong.genre}</Typography>
              </div>

              <div className="space-y-2">
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full bg-white/40 rounded-full transition-all duration-1000 ${isPlaying ? 'w-1/3' : 'w-0'}`} />
                </div>
                <div className="flex justify-between text-xs text-white/40 font-mono">
                  <span>{isPlaying ? "01:24" : "00:00"}</span>
                  <span>{currentSong.duration}</span>
                </div>
              </div>

              {/* Prepared for future audio element */}
              <audio ref={audioRef} src={currentSong.audioSrc || undefined} className="hidden" />
            </div>

            {/* Next Button */}
            <button 
              onClick={handleNext}
              className="p-3 md:p-4 rounded-full border border-white/10 text-white/50 hover:text-white hover:bg-white/10 hover:scale-105 active:scale-95 transition-all hidden sm:block bg-white/5 backdrop-blur-md"
              aria-label="Next song"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>

          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
