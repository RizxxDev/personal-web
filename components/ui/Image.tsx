"use client";

import { useRef, useState } from "react";
import NextImage, { ImageProps as NextImageProps } from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ImageProps extends NextImageProps {
  wrapperClassName?: string;
  parallax?: boolean;
  parallaxSpeed?: number;
}

export function Image({ wrapperClassName, parallax = false, parallaxSpeed = 0.5, alt, src, className, ...props }: ImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useGSAP(() => {
    if (!containerRef.current || !imageRef.current || !isLoaded) return;

    // Reveal Animation
    gsap.fromTo(
      containerRef.current,
      { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)" },
      {
        clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );

    gsap.fromTo(
      imageRef.current,
      { scale: 1.2 },
      {
        scale: 1,
        duration: 1.5,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );

    // Parallax
    if (parallax) {
      gsap.fromTo(
        imageRef.current,
        { yPercent: -10 * parallaxSpeed },
        {
          yPercent: 10 * parallaxSpeed,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          }
        }
      );
    }
  }, [isLoaded, parallax, parallaxSpeed]);

  return (
    <div 
      ref={containerRef} 
      className={cn("overflow-hidden bg-white/5 relative", wrapperClassName)}
      style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)" }}
    >
      <NextImage
        ref={imageRef}
        src={src}
        alt={alt}
        className={cn("object-cover", className)}
        onLoad={() => setIsLoaded(true)}
        {...props}
      />
    </div>
  );
}
