"use client";

import { Plus } from "lucide-react";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useId, useState } from "react";
import type { StoryImage } from "@/lib/service-imagery";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];


export function PageProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 32,
    mass: 0.25,
  });

  return (
    <div className="aa-page-progress" aria-hidden="true">
      <span>Page</span>
      <i>
        <m.b style={{ scaleY }} />
      </i>
      <span>End</span>
    </div>
  );
}

export type BlueprintTimelineItem = {
  no: string;
  label: string;
  title: string;
  text: string;
  image?: StoryImage;
};

export function BlueprintTimeline({ items }: { items: BlueprintTimelineItem[] }) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const panelId = useId();
  const hasImages = items.some(item => item.image);

  return (
    <div className={`aa-blueprint-timeline${hasImages ? " aa-photo-process" : ""}`}>
      <ol className="aa-blueprint-timeline-nav" aria-label="Service process steps">
        {items.map((item, index) => (
          <li key={item.no}>
            <button
              type="button"
              className={active === index ? "is-active" : ""}
              aria-pressed={active === index}
              aria-label={`${item.no} ${item.title}`}
              aria-controls={panelId}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
            >
              <span>{item.no}</span>
              <div>
                <small>{item.label}</small>
                <b>{item.title}</b>
              </div>
              <i />
            </button>
          </li>
        ))}
      </ol>

      <div className="aa-blueprint-timeline-stage" id={panelId} role="region" aria-label="Service process preview" aria-live="polite" aria-atomic="true">
        {hasImages && (
          <div className="aa-process-gallery">
            {items.map((item, index) => item.image && (
              <div className={`aa-process-scene${index === active ? " is-active" : ""}`} aria-hidden={index !== active} key={item.no}>
                <Image src={item.image.src} alt={item.image.alt} fill quality={75} sizes="(max-width: 1100px) calc(100vw - 48px), 720px" style={{ objectPosition: item.image.position }} />
              </div>
            ))}
            <div className="aa-process-shade" aria-hidden="true" />
          </div>
        )}
        <AnimatePresence mode="wait" initial={false}>
          <m.article
            key={items[active].no}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease }}
          >
            <span>{items[active].no} / {items[active].label}</span>
            <h3>{items[active].title}</h3>
            <p>{items[active].text}</p>
          </m.article>
        </AnimatePresence>

        <div className="aa-blueprint-timeline-meter" aria-hidden="true">
          <m.i
            animate={{ scaleX: (active + 1) / items.length }}
            transition={{ duration: 0.42, ease }}
          />
        </div>
      </div>
    </div>
  );
}

export type MotionFaqItem = {
  question: string;
  answer: string;
};

export function MotionFaq({ items, defaultOpen = 0 }: { items: MotionFaqItem[]; defaultOpen?: number }) {
  const [open, setOpen] = useState(defaultOpen);
  const reduceMotion = useReducedMotion();

  return (
    <div className="aa-motion-faq">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <article className={isOpen ? "is-open" : ""} key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <b>{item.question}</b>
              <Plus size={18} />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  className="aa-motion-faq-answer"
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease }}
                >
                  <p>{item.answer}</p>
                </m.div>
              )}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}

export function HoverStatRail({
  items,
}: {
  items: Array<{ no: string; label: string; text: string }>;
}) {
  return (
    <div className="aa-hover-stat-rail">
      {items.map((item) => (
        <div key={item.no}>
          <span>{item.no}</span>
          <b>{item.label}</b>
          <p>{item.text}</p>
          <i />
        </div>
      ))}
    </div>
  );
}

export function ScrollRevealSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      className={`aa-scroll-reveal ${className}`}
      initial={reduceMotion ? false : { opacity: 1, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.58, ease }}
    >
      {children}
    </m.div>
  );
}
