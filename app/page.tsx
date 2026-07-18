import SmoothScroll from "@/components/layout/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { MusicSection } from "@/components/sections/MusicSection";
import { DiarySection } from "@/components/sections/DiarySection";
import { ThoughtsSection } from "@/components/sections/ThoughtsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { BirthdayEvent } from "@/components/animations/BirthdayEvent";

export default function Page() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-[#050505] text-white selection:bg-white/30 selection:text-white">
        <Header />
        <HeroSection />
        <AboutSection />
        <GallerySection />
        <MusicSection />
        <DiarySection />
        <ThoughtsSection />
        <ContactSection />
        <Footer />
        <BirthdayEvent />
      </main>
    </SmoothScroll>
  );
}
