"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

const cars = [
  { id: "mercedes", name: "Mercedes-Benz G-Class", label: "G-Class", alt: "Overhead view of a dark Mercedes-Benz G-Class" },
  { id: "porsche", name: "Porsche 911 GT3 RS", label: "GT3 RS", alt: "Overhead view of a glossy red Porsche 911 GT3 RS" },
  { id: "defender", name: "Land Rover Defender", label: "Defender", alt: "Overhead view of a Land Rover Defender" },
];

/** Three real reference cutouts; motion is event driven and touch stays native. */
export function CarShowcase() {
  const host = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const [active, setActive] = useState(1);
  const reset = () => {
    cancelAnimationFrame(frame.current);
    host.current?.style.removeProperty("--car-look-x");
    host.current?.style.removeProperty("--car-look-y");
  };
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    reduced.addEventListener("change", reset);
    return () => { reduced.removeEventListener("change", reset); cancelAnimationFrame(frame.current); };
  }, []);
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      host.current?.style.setProperty("--car-look-x", `${x * 7}deg`);
      host.current?.style.setProperty("--car-look-y", `${-y * 4}deg`);
    });
  };
  return (
    <section className="aa-car-showcase" aria-labelledby="car-showcase-title">
      <div className="aa-shell">
        <div className="aa-showcase-heading"><span className="aa-film-label">Multi-brand car care</span><h2 id="car-showcase-title">Every line.<br /><span>Every detail.</span></h2></div>
        <div ref={host} className="aa-car-stage" onPointerMove={move} onPointerLeave={reset} role="group" aria-label="Three-car showcase">
          {cars.map((car, index) => (
            <button key={car.id} type="button" className={`aa-car-choice aa-car-${car.id}`} aria-label={`Inspect ${car.name}`} aria-pressed={active === index} onClick={() => setActive(index)} onFocus={() => setActive(index)}>
              <span className="aa-car-image"><Image src={`/images/showcase/forge-${car.id}.webp`} alt={car.alt} fill unoptimized sizes="(max-width: 640px) 29vw, (max-width: 1000px) 28vw, 330px" quality={80} /><span className="aa-car-glint" aria-hidden="true" /></span>
              <span className="aa-car-caption"><span>0{index + 1}</span>{car.label}<i aria-hidden="true" /></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
