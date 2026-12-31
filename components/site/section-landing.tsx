"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Corrects arrivals at a section from another page or a shared link. The
 * browser jumps before the pinned section has claimed its scroll distance, so
 * everything below it would be missed. Place it after the page's sections.
 */
export function SectionLanding() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    let moved = false;
    const land = () => {
      if (moved) return;
      ScrollTrigger.refresh();
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    };
    // Never fight a visitor who has already started scrolling.
    const release = () => { moved = true; };
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((name) => window.addEventListener(name, release, { once: true, passive: true }));
    const frame = requestAnimationFrame(land);
    if (document.readyState !== "complete") window.addEventListener("load", land, { once: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", land);
      events.forEach((name) => window.removeEventListener(name, release));
    };
  }, []);

  return null;
}
