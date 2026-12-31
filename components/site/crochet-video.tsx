"use client";

import { useEffect, useRef, useState } from "react";

/** A silent clip of the work. Plays only while in view, never by itself for reduced motion. */
export function CrochetVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) el.pause();
        else if (!stopped.current) el.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <figure className="nv-print nv-clip">
      <video
        ref={video}
        src="/angelica-crocheting.mp4"
        poster="/angelica-crocheting.jpg"
        width={720}
        height={1280}
        muted
        loop
        playsInline
        preload="none"
        aria-label="Doña Angélica crocheting a small two-colored bag, then the thread and a spool beside it"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <figcaption>
        <span>Doña Angélica at work</span>
        <button type="button" className="nv-link" onClick={toggle} aria-label={playing ? "Pause the video" : "Play the video"}>
          {playing ? "Pause" : "Play"}
        </button>
      </figcaption>
    </figure>
  );
}
