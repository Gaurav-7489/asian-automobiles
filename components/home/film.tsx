"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Silent, click-to-play film: nothing downloads until asked. Pauses offscreen and in hidden tabs. */
export function Film() {
  const host = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const wanted = useRef(false);
  const visible = useRef(true);
  const [source, setSource] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const sync = () => {
    const film = video.current;
    if (!film?.getAttribute("src")) return;
    if (wanted.current && visible.current && !document.hidden) void film.play().catch(() => {});
    else film.pause();
  };

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { visible.current = entry.isIntersecting; sync(); }, { threshold: 0.2 });
    observer.observe(host.current!);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, []);
  useEffect(sync, [source]);

  const toggle = () => {
    wanted.current = !playing;
    if (!source) setSource(matchMedia("(max-width: 760px)").matches ? "/videos/workshop-film-mobile.mp4" : "/videos/workshop-film.mp4");
    else sync();
  };

  return (
    <figure ref={host} className="film">
      <div className="frame">
        <Image src="/images/showcase/workshop-poster.jpg" alt="A technician in blue overalls working in an engine bay" fill sizes="(max-width: 1320px) 100vw, 1280px" quality={82} />
        {!failed && (
          <video ref={video} src={source} muted loop playsInline preload="none" aria-hidden="true" data-playing={playing}
            onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { if (source) setFailed(true); }} />
        )}
        {!failed && (
          <button type="button" className="button button-small film-toggle" onClick={toggle}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />} {playing ? "Pause film" : "Play film"}
          </button>
        )}
      </div>
      <figcaption>Engine work, silent film. Illustrative footage.</figcaption>
    </figure>
  );
}
