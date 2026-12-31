"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EMBLEM_OFFSETS } from "@/components/brand/logo-paths";
import { Wordmark } from "@/components/brand/wordmark";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Runs before first paint: plays the logo reveal once per browser session and
 * never for reduced motion. Add ?intro to the address to see it again.
 */
const INTRO_SCRIPT = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(!sessionStorage.getItem("nv-intro")||/[?&]intro/.test(location.search))&&scrollY<10){document.documentElement.dataset.intro="play";sessionStorage.setItem("nv-intro","1")}}catch(e){}`;

// Starts the Emblem level with the text column, so its round side is not cut off.
const EMBLEM_INSET = 180;

/** "ntv" inside the Emblem opens up into "nativa". */
function buildReveal(root: HTMLElement) {
  const q = gsap.utils.selector(root);
  const letter = (name: string) => q(`[data-letter="${name}"]`);
  const { t, v } = EMBLEM_OFFSETS;

  gsap.set(letter("n"), { x: EMBLEM_INSET });
  gsap.set(letter("t"), { x: t.x + EMBLEM_INSET });
  gsap.set(letter("v"), { x: v.x + EMBLEM_INSET });
  gsap.set(q(".nv-outline"), { x: EMBLEM_INSET, opacity: 1, strokeDasharray: "1000 1000", strokeDashoffset: 1000 });

  // Measured once, up front: the tween re-reads its start values after the
  // pieces have already moved.
  const slides = q("[data-slide]");
  const offscreen = slides.map((el) => window.innerWidth - el.getBoundingClientRect().left + 40);

  return gsap
    .timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        delete document.documentElement.dataset.intro;
      },
    })
    .to(q(".nv-outline"), { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 0)
    .fromTo(
      [letter("n"), letter("t"), letter("v")],
      { opacity: 0, y: 110 },
      { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 },
      0.25,
    )
    .addLabel("open", 1.2)
    .to(q(".nv-outline"), { opacity: 0, duration: 0.4, ease: "power1.in" }, "open")
    .to([letter("n"), letter("t"), letter("v")], { x: 0, duration: 0.7, ease: "power3.inOut" }, "open")
    .fromTo(
      [letter("a1"), letter("i"), letter("a2")],
      { opacity: 0, y: 70 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.07 },
      "open+=0.35",
    )
    .fromTo(
      q("[data-rise]"),
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.09 },
      "open+=0.35",
    )
    // Once the name has settled, the picture glides in from beyond the right edge,
    // its gold shape just ahead of it.
    .fromTo(
      slides,
      { opacity: 1, x: (i: number) => offscreen[i] },
      { x: 0, duration: 1.2, stagger: 0.12 },
      "open+=1",
    );
}

export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const hero = root.current;
      const nav = document.querySelector<HTMLElement>("[data-site-nav]");
      const slot = nav?.querySelector<HTMLElement>("[data-nav-logo]");
      const home = hero?.querySelector<HTMLElement>("[data-dock]");
      const mover = hero?.querySelector<HTMLElement>("[data-dock-move]");
      if (!hero || !nav || !slot || !home || !mover) return;

      if (document.documentElement.dataset.intro === "play") buildReveal(hero);

      // Scroll distance at which the big logo reaches its place in the bar.
      const distance = () =>
        home.getBoundingClientRect().top + window.scrollY - slot.getBoundingClientRect().top;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(mover, {
          x: () => slot.getBoundingClientRect().left - home.getBoundingClientRect().left,
          scale: () => slot.offsetWidth / home.offsetWidth,
          ease: "none",
          scrollTrigger: { start: 0, end: distance, scrub: true, invalidateOnRefresh: true },
        });
      });

      // At that point the bar's own logo takes over from the big one.
      const setDocked = (docked: boolean) => {
        nav.dataset.docked = String(docked);
        mover.style.visibility = docked ? "hidden" : "";
      };
      ScrollTrigger.create({
        start: distance,
        onEnter: () => setDocked(true),
        onLeaveBack: () => setDocked(false),
      });
    },
    { scope: root },
  );

  return (
    <section id="top" className="nv-hero" ref={root} aria-labelledby="hero-title">
      {/* The type swap keeps React from warning on client-side navigation, where
          the script must not run anyway (see Next.js "Preventing Flash" guide). */}
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }}
      />
      <div>
        <div className="nv-dock" data-dock>
          <div className="nv-dock-move" data-dock-move>
            <Wordmark withEmblem />
          </div>
        </div>
        <h1 id="hero-title" data-rise>Handbags crocheted by hand in Colombia.</h1>
        <p className="nv-lead" data-rise>Slow-made with intention, shaped by ancestral hands.</p>
        <div className="nv-actions" data-rise>
          <a href="#products" className="nv-btn">See the bags</a>
          <a href="#artisan" className="nv-link">Meet Our Artisan</a>
        </div>
      </div>

      <div className="nv-print-wrap">
        <div className="nv-print-shape" aria-hidden="true" data-slide />
        <figure className="nv-print" data-slide data-thread-start>
          <div className="nv-print-img">
            <Image
              src="/MainC.jpg"
              alt="Frida, a fuchsia bucket bag made with fique fiber, with a strap of large polished beads"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 56rem) 29rem, 90vw"
            />
          </div>
          <figcaption>
            <span>Frida</span>
            <span>Made with fique fiber</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
