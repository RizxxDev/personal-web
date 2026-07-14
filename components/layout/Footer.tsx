import { Container } from "../layout/Container";
import { Typography } from "../ui/Typography";

export function Footer() {
  return (
    <footer className="py-12 bg-[#050505] border-t border-white/5">
      <Container className="flex flex-col md:flex-row justify-between items-center gap-6">
        <Typography variant="caption" className="text-white/30">
          © {new Date().getFullYear()} Riziq Fahrezzi. All rights reserved.
        </Typography>
        
        <div className="flex items-center gap-6">
          <a href="#" className="font-sans text-xs text-white/30 hover:text-white/70 uppercase tracking-widest transition-colors">
            Twitter
          </a>
          <a href="#" className="font-sans text-xs text-white/30 hover:text-white/70 uppercase tracking-widest transition-colors">
            Instagram
          </a>
          <a href="#" className="font-sans text-xs text-white/30 hover:text-white/70 uppercase tracking-widest transition-colors">
            Spotify
          </a>
        </div>
      </Container>
    </footer>
  );
}
