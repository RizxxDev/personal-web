"use client";

import { useState } from "react";
import { Container } from "../layout/Container";
import { Typography } from "../ui/Typography";
import { FadeIn } from "../animations/FadeIn";
import { X, Lock } from "lucide-react";

interface DiaryEntry {
  id: string;
  date: string;
  day: string;
  title: string;
  coverImage: string;
  spotifyUrl: string;
  content: string[];
  isLocked?: boolean;
  lockType?: "pin" | "question";
  lockQuestion?: string;
  lockAnswer?: string;
}

const DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: "entry-1",
    date: "15 July 2026",
    day: "Wednesday",
    title: "A New Beginning",
    coverImage: "/images/aboutyou.jpg", // Menggunakan gambar yang sudah ada sebagai placeholder
    spotifyUrl: "https://open.spotify.com/embed/track/4PTG3Z6ehGkBFwjybzWkR8?utm_source=generator", // Contoh embed spotify
    content: [
      "Today marks a significant milestone. I've finally started putting together the pieces of this digital sanctuary. It's fascinating how a blank canvas on a screen can eventually transform into a space that feels like home.",
      "The design process is never linear. It's a continuous loop of adding, removing, and refining until everything sits in perfect harmony. I spent hours just adjusting the typography, making sure the tracking felt right.",
      "Music has been my constant companion throughout this process. Sometimes, the right chord progression can unlock a visual idea you didn't know you had."
    ]
  },
  {
    id: "entry-2",
    date: "10 July 2026",
    day: "Friday",
    title: "Quiet Moments",
    coverImage: "/images/iqro.jpg",
    spotifyUrl: "https://open.spotify.com/embed/track/21jGcNKet2qwijlDFuPiPb?utm_source=generator",
    content: [
      "There is profound beauty in silence. When the world outside slows down, the mind finally has the space to stretch out and breathe.",
      "I've been thinking about how digital interfaces often demand our attention constantly. Notifications, pop-ups, endless feeds. What if we designed spaces that asked for nothing?",
      "Spaces that just allowed you to exist, to read, to listen, and to reflect. That is the core philosophy I want to embed here."
    ]
  },
  {
    id: "entry-3",
    date: "05 July 2026",
    day: "Sunday",
    title: "Secret Thoughts",
    coverImage: "/images/shapeofmyheart.jpg",
    spotifyUrl: "https://open.spotify.com/embed/track/1Lkt1zKqP1B1Pqf4u0qT4m?utm_source=generator",
    content: [
      "This is a very private thought that I don't want everyone to read immediately.",
      "Sometimes you have to protect your most precious memories behind a small barrier, just to see who cares enough to ask for the key.",
      "If you are reading this, thank you for paying attention."
    ],
    isLocked: true,
    lockType: "question",
    lockQuestion: "Apa nama kota favorit saya?",
    lockAnswer: "Jakarta"
  }
];

export function DiarySection() {
  const [selectedEntry, setSelectedEntry] = useState<DiaryEntry | null>(null);
  const [unlockPromptEntry, setUnlockPromptEntry] = useState<DiaryEntry | null>(null);
  const [unlockInput, setUnlockInput] = useState("");
  const [unlockError, setUnlockError] = useState(false);

  // Mencegah scrolling saat modal terbuka
  if (typeof window !== "undefined") {
    if (selectedEntry || unlockPromptEntry) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }

  const handleEntryClick = (entry: DiaryEntry) => {
    if (entry.isLocked) {
      setUnlockPromptEntry(entry);
      setUnlockInput("");
      setUnlockError(false);
    } else {
      setSelectedEntry(entry);
    }
  };

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!unlockPromptEntry || !unlockPromptEntry.lockAnswer) return;

    if (unlockInput.toLowerCase().trim() === unlockPromptEntry.lockAnswer.toLowerCase().trim()) {
      setUnlockPromptEntry(null);
      setSelectedEntry(unlockPromptEntry);
    } else {
      setUnlockError(true);
    }
  };

  return (
    <section id="diary" className="py-32 md:py-48 bg-[#080808]">
      <Container>
        <div className="mb-20 text-center">
          <FadeIn>
            <Typography variant="caption" className="mb-4 block text-white/40">
              04 — Personal Archive
            </Typography>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Typography variant="h2" className="text-white/90">
              Digital Diary
            </Typography>
          </FadeIn>
          <FadeIn delay={0.2}>
            <Typography variant="body" className="max-w-xl mx-auto mt-6 text-white/50">
              A collection of scattered thoughts, visual memories, and the soundtracks that accompanied them.
            </Typography>
          </FadeIn>
        </div>

        {/* Grid Buku Diary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DIARY_ENTRIES.map((entry, index) => (
            <FadeIn key={entry.id} delay={0.2 + index * 0.1} yOffset={30}>
              <button 
                onClick={() => handleEntryClick(entry)}
                className="w-full text-left group relative aspect-[3/4] rounded-sm overflow-hidden bg-[#111] border border-white/5 shadow-2xl transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
              >
                {/* Efek lipatan buku (Book spine effect) */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/60 to-transparent z-20 pointer-events-none" />
                <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-white/10 z-20 pointer-events-none mix-blend-overlay" />
                
                {/* Cover Image */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={entry.coverImage} 
                    alt={entry.title} 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
                </div>

                {/* Cover Text */}
                <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end">
                  <span className="font-mono text-xs text-white/50 mb-2 uppercase tracking-widest">
                    {entry.date}
                  </span>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-2xl md:text-3xl text-white/90 font-medium leading-tight group-hover:text-white transition-colors">
                      {entry.title}
                    </h3>
                    {entry.isLocked && (
                      <Lock className="w-5 h-5 text-white/40 flex-shrink-0 mt-1" />
                    )}
                  </div>
                </div>
              </button>
            </FadeIn>
          ))}
        </div>
      </Container>

      {/* Unlock Prompt Modal */}
      {unlockPromptEntry && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer animate-in fade-in duration-300"
            onClick={() => setUnlockPromptEntry(null)}
          />
          <div className="relative w-full max-w-sm bg-[#111] border border-white/10 rounded-xl shadow-2xl p-6 animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setUnlockPromptEntry(null)}
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-white/5 rounded-full text-white/70">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl text-white">Entry Terkunci</h3>
            </div>
            
            <form onSubmit={handleUnlockSubmit}>
              <label className="block text-sm text-white/60 mb-3 font-sans">
                {unlockPromptEntry.lockType === "question" 
                  ? unlockPromptEntry.lockQuestion 
                  : "Masukkan PIN rahasia untuk membuka"}
              </label>
              
              <input 
                type={unlockPromptEntry.lockType === "pin" ? "password" : "text"}
                value={unlockInput}
                onChange={(e) => {
                  setUnlockInput(e.target.value);
                  setUnlockError(false);
                }}
                className={`w-full bg-black/50 border ${unlockError ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-white/30'} rounded-lg px-4 py-3 text-white placeholder-white/20 outline-none transition-colors mb-2`}
                placeholder={unlockPromptEntry.lockType === "pin" ? "••••" : "Jawaban..."}
                autoFocus
              />
              
              {unlockError && (
                <p className="text-red-400 text-xs mt-1 mb-4">Jawaban tidak tepat, coba lagi.</p>
              )}
              
              <button 
                type="submit"
                className="w-full mt-4 bg-white text-black font-medium rounded-lg px-4 py-3 hover:bg-white/90 transition-colors"
              >
                Buka Kunci
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal / Buku Fisik Terbuka */}
      {selectedEntry && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 lg:p-12">
          {/* Backdrop gelap */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer animate-in fade-in duration-300"
            onClick={() => setSelectedEntry(null)}
          />
          
          {/* Kontainer Kertas Modern */}
          <div className="relative w-full max-w-6xl h-[90vh] md:h-auto md:max-h-[85vh] bg-[#f9f9f7] rounded-xl shadow-[0_0_60px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col animate-in zoom-in-95 duration-500 ease-out">
            
            {/* Tombol Close (Fixed relative to modal) */}
            <button 
              onClick={() => setSelectedEntry(null)}
              className="absolute top-4 right-4 md:top-6 md:right-6 z-50 p-2 rounded-full bg-black/5 hover:bg-black/10 text-black/60 hover:text-black transition-colors backdrop-blur-md"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Scrollable Content Wrapper */}
            <div className="flex-1 overflow-y-auto w-full flex flex-col md:flex-row scrollbar-thin scrollbar-thumb-black/10">
              
              {/* Halaman Kiri (Media & Audio) */}
              <div className="w-full md:w-5/12 bg-[#f0f0eb] border-b md:border-b-0 md:border-r border-black/5 p-6 md:p-10 flex flex-col flex-shrink-0">
                <div className="w-full aspect-[4/3] md:aspect-square rounded-sm overflow-hidden mb-8 shadow-inner relative mt-10 md:mt-0">
                  <img 
                    src={selectedEntry.coverImage} 
                    alt={selectedEntry.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="mt-auto">
                  <p className="font-mono text-xs uppercase tracking-widest text-black/40 mb-4">Soundtrack of the day</p>
                  {selectedEntry.spotifyUrl ? (
                    <iframe 
                      style={{ borderRadius: '12px' }} 
                      src={selectedEntry.spotifyUrl} 
                      width="100%" 
                      height="152" 
                      frameBorder="0" 
                      allowFullScreen={false} 
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                      loading="lazy"
                    ></iframe>
                  ) : (
                    <div className="w-full p-4 border border-black/10 rounded-xl text-center text-black/40 text-sm font-sans">
                      No soundtrack added.
                    </div>
                  )}
                </div>
              </div>

              {/* Halaman Kanan (Teks Cerita) */}
              <div className="w-full md:w-7/12 p-6 md:p-12 lg:p-16 flex flex-col">
                <div className="max-w-xl mx-auto w-full">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="font-mono text-xs md:text-sm tracking-wider text-black/50 uppercase">
                      {selectedEntry.day}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-black/20" />
                    <span className="font-mono text-xs md:text-sm tracking-wider text-black/50 uppercase">
                      {selectedEntry.date}
                    </span>
                  </div>
                  
                  <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-black font-medium leading-tight mb-8 md:mb-10">
                    {selectedEntry.title}
                  </h2>

                  <div className="space-y-6">
                    {selectedEntry.content.map((paragraph, idx) => (
                      <p key={idx} className="font-sans text-base md:text-lg text-black/70 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
}
