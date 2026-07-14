import { Container } from "../layout/Container";
import { Typography } from "../ui/Typography";
import { TextReveal } from "../animations/TextReveal";
import { FadeIn } from "../animations/FadeIn";
import { Play } from "lucide-react";

export function MusicSection() {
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

        {/* Custom Spotify-like Player UI mockup */}
        <FadeIn delay={0.4} yOffset={40}>
          <div className="max-w-md mx-auto p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
            <div className="aspect-square bg-[#222] rounded-xl mb-6 overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 to-emerald-900/40 mix-blend-overlay" />
              {/* Minimal geometric cover art representing dream pop/ambient */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <button className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center pl-1 transform scale-90 group-hover:scale-100 transition-transform duration-500">
                  <Play className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            <div className="text-center space-y-1 mb-6">
              <Typography variant="h4" className="text-white text-lg">Midnight Mountains</Typography>
              <Typography variant="body" className="text-sm text-white/50">Dream Pop • Instrumental</Typography>
            </div>

            <div className="space-y-2">
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-white/40 w-1/3 rounded-full" />
              </div>
              <div className="flex justify-between text-xs text-white/40 font-mono">
                <span>01:24</span>
                <span>04:32</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
