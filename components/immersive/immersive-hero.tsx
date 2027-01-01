"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { businessFacts } from "@/lib/business-facts";

type Connection = { saveData?: boolean };

/** A silent film with a permanent poster, explicit controls and native scrolling. */
export function ImmersiveHero() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const syncPlayback = useRef<() => void>(() => {});
  const manualPause = useRef(false);
  const manualPlay = useRef(false);
  const [source, setSource] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = section.current;
    const film = video.current;
    if (!host || !film) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    let visible = false;
    const sync = () => {
      if (!visible || document.hidden || manualPause.current || ((reduced.matches || connection?.saveData) && !manualPlay.current)) {
        film.pause();
        return;
      }
      if (!film.getAttribute("src")) {
        setSource(matchMedia("(max-width: 760px)").matches ? "/videos/workshop-film-mobile.mp4" : "/videos/workshop-film.mp4");
      } else {
        void film.play().catch(() => { /* The play control remains available if autoplay is declined. */ });
      }
    };
    syncPlayback.current = sync;
    const preferenceChanged = () => {
      manualPlay.current = false;
      if (reduced.matches) {
        film.pause();
        setSource(undefined);
        setReady(false);
      } else sync();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: .08 });
    observer.observe(host);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", preferenceChanged);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", preferenceChanged);
      film.pause();
      syncPlayback.current = () => {};
    };
  }, []);

  const toggle = () => {
    const film = video.current;
    if (!film) return;
    if (!film.paused) {
      manualPause.current = true;
      manualPlay.current = false;
      film.pause();
    } else {
      manualPause.current = false;
      manualPlay.current = true;
      if (failed) { setReady(false); film.load(); }
      setFailed(false);
      syncPlayback.current();
    }
  };

  return (
    <section ref={section} className="aa-film-hero" aria-labelledby="hero-title">
      <Image className="aa-film-poster" src="/images/showcase/workshop-poster.jpg" alt="Cars inside a dramatically lit automotive workshop" fill priority unoptimized sizes="100vw" quality={80} />
      <video ref={video} className="aa-hero-film" data-ready={ready && !failed} src={source} muted loop playsInline preload={source ? "auto" : "none"} aria-hidden="true"
        onLoadedData={() => { setReady(true); syncPlayback.current(); }} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => { setFailed(true); setPlaying(false); }} />
      <div className="aa-film-shade" aria-hidden="true" />
      <div className="aa-shell aa-film-content">
        <p className="aa-film-location">{businessFacts.address.locality} / Kerala</p>
        <h1 id="hero-title">Care.<br /><span>In every detail.</span></h1>
        <div className="aa-film-bottom">
          <div className="aa-film-services" aria-label="Workshop services">
            <Link href="/services/car-service-maintenance/">Service <ArrowUpRight size={15} /></Link>
            <Link href="/services/mechanical-repairs/">Repairs <ArrowUpRight size={15} /></Link>
            <Link href="/spare-parts/">Parts <ArrowUpRight size={15} /></Link>
          </div>
          <a className="aa-ap-scroll aa-film-scroll" href="#services">Explore our services <ArrowDown size={17} /></a>
          <button className="aa-film-control" type="button" onClick={toggle} aria-label={playing ? "Pause hero film" : "Play hero film"}>
            {playing ? <Pause size={16} /> : <Play size={16} />}<span>{playing ? "Pause film" : "Play film"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
