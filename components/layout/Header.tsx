"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!headerRef.current) return;

    gsap.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        delay: 3.8,
      }
    );
  }, []);

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 p-6 bg-[#050505]/40 backdrop-blur-md border-b border-white/5 text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="font-sans text-sm tracking-widest uppercase hover:opacity-70 transition-opacity">
          Riziq Fahrezzi
        </Link>
        <nav ref={linksRef} className="hidden md:flex items-center gap-8 text-sm tracking-widest uppercase">
          {["About", "Gallery", "Music", "Thoughts", "Contact"].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="hover:opacity-70 transition-opacity"
            >
              {item}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
