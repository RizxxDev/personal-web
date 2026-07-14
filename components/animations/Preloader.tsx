"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function Preloader() {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (!container.current || !textRef.current || !counterRef.current) return;

    // Prevent scrolling while preloader is active
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        setIsDone(true);
        document.body.style.overflow = "";
      },
    });

    // Animate counter
    tl.to(counterRef.current, {
      innerText: 100,
      duration: 2,
      snap: { innerText: 1 },
      ease: "power2.inOut",
    });

    // Fade out text
    tl.to(
      textRef.current,
      {
        opacity: 0,
        y: -20,
        duration: 0.8,
        ease: "power3.inOut",
      },
      "+=0.2"
    );

    // Slide up preloader container
    tl.to(
      container.current,
      {
        yPercent: -100,
        duration: 1.2,
        ease: "power4.inOut",
      },
      "-=0.4"
    );
  }, []);

  if (isDone) return null;

  return (
    <div
      ref={container}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white"
    >
      <div ref={textRef} className="flex flex-col items-center gap-4">
        <div className="font-serif text-3xl font-light tracking-widest text-white/90">
          LOADING...
        </div>
        <div className="font-mono text-sm text-white/50">
          <span ref={counterRef}>0</span>%
        </div>
      </div>
    </div>
  );
}
