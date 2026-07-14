"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  icon?: boolean;
}

export function Button({
  children,
  href,
  onClick,
  className,
  variant = "primary",
  icon = false,
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-sans text-sm font-medium transition-all duration-300 ease-out active:scale-95";
  
  const variants = {
    primary: "bg-white text-black hover:bg-white/90",
    secondary: "bg-white/10 text-white hover:bg-white/20 backdrop-blur-md",
    outline: "border border-white/20 text-white hover:bg-white/10 hover:border-white/30",
    ghost: "text-white/70 hover:text-white hover:bg-white/5",
  };

  const content = (
    <>
      {children}
      {icon && <ArrowUpRight className="w-4 h-4" />}
    </>
  );

  const combinedClassName = cn(baseStyles, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedClassName}>
      {content}
    </button>
  );
}
