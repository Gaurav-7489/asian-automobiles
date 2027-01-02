"use client";

import Image from "next/image";
import { m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowDown } from "lucide-react";

const spring = { stiffness: 120, damping: 18, mass: 0.6 };

/**
 * One studio photograph: it eases from a closer crop to the whole car on scroll and answers the
 * pointer with a few degrees of tilt. It is a single view, so no rotation is offered.
 */
export function Hero() {
  const section = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const animate = mounted && !reduce;

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 0.7], [1.09, 1]);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const rotateY = useTransform(sx, [-1, 1], [-3, 3]);
  const rotateX = useTransform(sy, [-1, 1], [2, -2]);
  const shift = useTransform(sx, [-1, 1], [-12, 12]);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!animate || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - box.left) / box.width) * 2 - 1);
    y.set(((event.clientY - box.top) / box.height) * 2 - 1);
  };
  const leave = () => { x.set(0); y.set(0); };

  const sizes = "(max-width: 699px) 135vw, (max-width: 1500px) 100vw, 1500px";

  return (
    <section ref={section} className="hero" aria-labelledby="hero-title">
      <div className="hero-stage" onPointerMove={move} onPointerLeave={leave}>
        <Image className="hero-backdrop" src="/images/studio/studio-background.jpg" alt="" fill sizes="100vw" quality={75} priority />
        <div className="hero-copy shell">
          <p className="eyebrow">Asian Automobiles · Chennai</p>
          <h1 id="hero-title">Car care,<br />up close.</h1>
        </div>
        <div className="hero-car-wrap">
          <m.div className="hero-car" style={animate ? { scale, rotateX, rotateY, x: shift } : undefined}>
            <div className="hero-car-enter">
              <Image src="/images/studio/studio-shadow.png" alt="" fill sizes={sizes} quality={75} priority />
              <Image src="/images/studio/studio-car.png" alt="Dark grey sedan in a studio, seen from the front three-quarter angle" fill sizes={sizes} quality={82} priority />
            </div>
          </m.div>
        </div>
        <span className="hero-light" aria-hidden="true" />
        <div className="hero-foot shell">
          <a className="button" href="#services">Explore services <ArrowDown size={16} aria-hidden="true" /></a>
          <p>Anna Nagar West Extension</p>
        </div>
      </div>
    </section>
  );
}
