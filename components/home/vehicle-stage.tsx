"use client";

import Image from "next/image";
import { m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

const cars = [
  { id: "suv", label: "SUV", src: "/images/showcase/forge-mercedes.webp", width: 640, height: 1267, alt: "Overhead view of a black boxy SUV" },
  { id: "sports", label: "Sports car", src: "/images/showcase/forge-porsche.webp", width: 708, height: 1402, alt: "Overhead view of a red sports car" },
  { id: "offroad", label: "4×4", src: "/images/showcase/forge-defender.webp", width: 640, height: 1269, alt: "Overhead view of a black four-wheel drive" },
] as const;

/** Three overhead cutouts that part as the section scrolls into view. Settled state is the CSS default. */
export function VehicleStage() {
  const section = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(1);
  useEffect(() => setMounted(true), []);
  const animate = mounted && !reduce;

  const { scrollYProgress } = useScroll({ target: section, offset: ["start 90%", "center 55%"] });
  const spread = useTransform(scrollYProgress, [0, 1], [0.35, 1]);
  const zoom = useTransform(scrollYProgress, [0, 1], [1.14, 1]);
  const sweep = useTransform(scrollYProgress, [0, 1], ["-60%", "160%"]);
  const x = useMotionValue(0);
  const depth = useSpring(x, { stiffness: 90, damping: 20 });

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!animate || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - box.left) / box.width - 0.5) * 16);
  };

  return (
    <section ref={section} className="section vehicles" aria-labelledby="vehicles-title">
      <div className="shell">
        <h2 id="vehicles-title">Every shape, from above.</h2>
      </div>
      <div className="vehicle-floor" onPointerMove={move} onPointerLeave={() => x.set(0)}>
        <m.div className="vehicle-row" style={animate ? ({ "--spread": spread, scale: zoom, x: depth } as never) : undefined}>
          {cars.map((car, index) => (
            <div key={car.id} className={`vehicle${active === index ? " is-active" : ""}`} style={{ "--side": index - 1 } as CSSProperties} onClick={() => setActive(index)}>
              <Image src={car.src} alt={car.alt} width={car.width} height={car.height} sizes="(max-width: 699px) 130px, 303px" quality={82} />
            </div>
          ))}
        </m.div>
        {animate && <m.span className="vehicle-sweep" style={{ x: sweep }} aria-hidden="true" />}
      </div>
      <div className="vehicle-controls shell" role="group" aria-label="Choose a vehicle">
        {cars.map((car, index) => (
          <button key={car.id} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{car.label}</button>
        ))}
      </div>
      <p className="note shell">Illustrative vehicles. Not for sale, and not customer work.</p>
    </section>
  );
}
