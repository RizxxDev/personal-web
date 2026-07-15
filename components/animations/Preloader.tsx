"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function Preloader() {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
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
    const count = { val: 0 };
    tl.to(count, {
      val: 100,
      duration: 2,
      ease: "power2.inOut",
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.innerText = Math.round(count.val).toString();
        }
        if (progressRef.current) {
          progressRef.current.style.width = `${count.val}%`;
        }
      },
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
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505] text-white"
    >
      <div ref={textRef} className="flex flex-col items-center gap-6">
        <div className="font-serif text-4xl md:text-5xl font-light tracking-[0.2em] text-white/90">
          LOADING
        </div>
        <div className="flex items-center gap-4">
          <div className="w-24 md:w-48 h-[1px] bg-white/10 relative overflow-hidden">
            <div 
              ref={progressRef}
              className="absolute top-0 left-0 h-full bg-white/60" 
              style={{ width: '0%' }}
            />
          </div>
          <div className="font-mono text-xs md:text-sm text-white/50 w-12 text-right">
            <span ref={counterRef}>0</span>%
          </div>
        </div>
      </div>
    </div>
  );
}
