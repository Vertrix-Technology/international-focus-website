import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

type RevealDirection = "up" | "left" | "right" | "scale";

interface RevealProps {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
  delayMs?: number;
}

function shouldRevealImmediately(): boolean {
  if (typeof window === "undefined") {
    return true;
  }

  if (!("IntersectionObserver" in window)) {
    return true;
  }

  if (typeof window.matchMedia !== "function") {
    return true;
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Reveal({
  children,
  className = "",
  direction = "up",
  delayMs = 0,
}: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(shouldRevealImmediately);

  useEffect(() => {
    if (isRevealed) {
      return;
    }

    const element = elementRef.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [isRevealed]);

  const safeDelay = Math.max(0, Math.min(delayMs, 1000));

  const revealStyle = {
    "--if-reveal-delay": `${safeDelay}ms`,
  } as CSSProperties;

  const directionClass =
    direction === "up" ? "" : `if-reveal--${direction}`;

  return (
    <div
      ref={elementRef}
      className={`if-reveal ${directionClass} ${className}`.trim()}
      data-revealed={isRevealed}
      style={revealStyle}
    >
      {children}
    </div>
  );
}