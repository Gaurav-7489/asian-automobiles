"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";

/** A light follows the finish photograph without changing or inventing a before/after result. */
export function FinishStudy() {
  const surface = useRef<HTMLDivElement>(null);
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    surface.current?.style.setProperty("--finish-light", `${(event.clientX - bounds.left) / bounds.width * 100}%`);
  };
  return (
    <section className="aa-finish-study" aria-label="Automotive finish detail">
      <div ref={surface} className="aa-finish-surface" onPointerMove={move} onPointerLeave={() => surface.current?.style.removeProperty("--finish-light")}>
        <Image src="/images/showcase/finish-detail.webp" alt="Workshop lights reflecting in the polished paint and rear lamp of a black car" fill unoptimized sizes="100vw" quality={80} />
        <div className="aa-finish-light" aria-hidden="true" />
      </div>
      <div className="aa-shell"><p className="aa-finish-caption">The finishing touch.</p></div>
    </section>
  );
}
