"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Animate the photograph once, keeping the card and its text in normal flow. */
export function PhotoReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.revealed = "true";
      observer.disconnect();
    }, { threshold: .16 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div className="aa-svc-photo" ref={ref}>{children}</div>;
}
