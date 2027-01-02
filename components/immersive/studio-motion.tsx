"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Small, event-driven depth movement; vertical scrolling always stays native. */
export function StudioMotion({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const layer = motionRef.current;
    const hero = stage?.closest("section");
    if (!stage || !layer || !hero) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let visible = true;

    const reset = () => {
      layer.style.removeProperty("--car-x");
      layer.style.removeProperty("--car-y");
      layer.style.removeProperty("--car-rx");
      layer.style.removeProperty("--car-ry");
      layer.style.removeProperty("--car-scale");
    };
    const render = () => {
      frame = 0;
      if (reduced.matches) { reset(); return; }
      if (!visible) return;
      const bounds = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -bounds.top / (innerHeight * .45)));
      layer.style.setProperty("--car-x", `${pointerX * 8}px`);
      layer.style.setProperty("--car-y", `${pointerY * 3}px`);
      layer.style.setProperty("--car-rx", `${-pointerY * 1.1}deg`);
      layer.style.setProperty("--car-ry", `${pointerX * 1.8}deg`);
      layer.style.setProperty("--car-scale", `${1.012 - progress * .012}`);
    };
    const schedule = () => {
      if (!frame && visible && !reduced.matches) frame = requestAnimationFrame(render);
    };
    const move = (event: PointerEvent) => {
      if (!finePointer.matches || event.pointerType === "touch" || reduced.matches) return;
      const bounds = stage.getBoundingClientRect();
      pointerX = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      pointerY = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
      schedule();
    };
    const leave = () => { pointerX = 0; pointerY = 0; schedule(); };
    const preferenceChanged = () => { pointerX = 0; pointerY = 0; reset(); schedule(); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    observer.observe(hero);
    stage.addEventListener("pointermove", move, { passive: true });
    stage.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reduced.addEventListener("change", preferenceChanged);
    finePointer.addEventListener("change", preferenceChanged);
    schedule();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", preferenceChanged);
      finePointer.removeEventListener("change", preferenceChanged);
      reset();
    };
  }, []);

  return <div className="aa-ap-stage" ref={stageRef}><div className="aa-ap-motion" ref={motionRef}>{children}</div></div>;
}
