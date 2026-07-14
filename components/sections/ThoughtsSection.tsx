import { Container } from "../layout/Container";
import { Typography } from "../ui/Typography";
import { FadeIn } from "../animations/FadeIn";

export function ThoughtsSection() {
  const thoughts = [
    {
      date: "Oct 2026",
      title: "The Architecture of Silence",
      excerpt: "Why minimal design is not about emptiness, but about giving the necessary things room to breathe."
    },
    {
      date: "Aug 2026",
      title: "Finding the Rhythm",
      excerpt: "How tempo in music translates directly to pacing in digital interactions and interface design."
    }
  ];

  return (
    <section id="thoughts" className="py-32 md:py-48 bg-[#0a0a0a]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <FadeIn>
              <Typography variant="caption" className="mb-4 block text-white/40">
                04 — Reflections
              </Typography>
            </FadeIn>
            <Typography variant="h2" className="text-white/90">
              Scattered Thoughts
            </Typography>
          </div>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {thoughts.map((thought, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="group flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12 py-10 border-b border-white/10 hover:border-white/30 transition-colors duration-500 cursor-pointer">
                <Typography variant="caption" className="w-24 shrink-0 text-white/40 group-hover:text-white/70 transition-colors">
                  {thought.date}
                </Typography>
                <div className="space-y-3">
                  <Typography variant="h3" className="text-xl md:text-3xl text-white/80 group-hover:text-white transition-colors">
                    {thought.title}
                  </Typography>
                  <Typography variant="body" className="max-w-2xl text-white/50 group-hover:text-white/70 transition-colors">
                    {thought.excerpt}
                  </Typography>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
