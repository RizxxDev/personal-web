import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TypographyProps {
  variant?: "h1" | "h2" | "h3" | "h4" | "body" | "caption";
  className?: string;
  children: ReactNode;
  as?: React.ElementType;
}

export function Typography({
  variant = "body",
  className,
  children,
  as,
}: TypographyProps) {
  const Component = as || (
    variant === "h1" ? "h1" :
    variant === "h2" ? "h2" :
    variant === "h3" ? "h3" :
    variant === "h4" ? "h4" :
    variant === "caption" ? "span" : "p"
  );

  const styles = {
    h1: "font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-white",
    h2: "font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white/90",
    h3: "font-serif text-2xl md:text-3xl lg:text-4xl font-medium text-white/80",
    h4: "font-sans text-xl md:text-2xl font-medium text-white/80",
    body: "font-sans text-base md:text-lg leading-relaxed text-white/70 tracking-wide",
    caption: "font-sans text-xs md:text-sm text-white/50 tracking-widest uppercase",
  };

  return (
    <Component className={cn(styles[variant], className)}>
      {children}
    </Component>
  );
}
