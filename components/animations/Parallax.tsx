"use client";

import { ReactNode, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function Parallax({ children, speed = 1, className = "" }: ParallaxProps) {
  const container = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current || !target.current) return;

    const yVal = speed * 100;

    gsap.fromTo(
      target.current,
      { y: -yVal },
      {
        y: yVal,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      }
    );
  }, { scope: container });

  return (
    <div ref={container} className={`overflow-hidden ${className}`}>
      <div ref={target} className="h-[120%] -top-[10%] relative w-full">
        {children}
      </div>
    </div>
  );
}
