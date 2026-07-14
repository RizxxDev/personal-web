"use client";

import { ReactNode, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

export function FadeIn({ children, delay = 0, duration = 1, yOffset = 50, className = "" }: FadeInProps) {
  const element = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!element.current) return;

    gsap.fromTo(
      element.current,
      {
        opacity: 0,
        y: yOffset,
      },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, { scope: element });

  return (
    <div ref={element} className={className}>
      {children}
    </div>
  );
}
