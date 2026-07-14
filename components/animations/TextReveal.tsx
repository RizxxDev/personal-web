"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: React.ElementType;
}

export function TextReveal({ text, className = "", delay = 0, as: Component = "p" }: TextRevealProps) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;

    const split = new SplitType(container.current, { types: "lines,words,chars" });

    gsap.from(split.chars, {
      opacity: 0,
      y: 20,
      rotationX: -90,
      stagger: 0.02,
      duration: 1,
      delay: delay,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });

    return () => {
      split.revert();
    };
  }, { scope: container });

  return (
    <Component ref={container} className={`[perspective:1000px] ${className}`}>
      {text}
    </Component>
  );
}
