"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SCENES = [
  {
    src: "/gallery3.jpg",
    alt: "A woman in a white linen shirt and blue trousers holding Ambar by its beaded handle",
    caption: "A slow morning",
    drift: -24,
  },
  {
    src: "/gallery1.jpg",
    alt: "A woman in a green dress at an outdoor lunch with friends, Ambar hanging from her wrist",
    caption: "A long lunch",
    drift: 36,
  },
  {
    src: "/gallery2.jpg",
    alt: "A woman in a black dress on a rooftop at sunset, Ambar on her arm",
    caption: "An evening out",
    drift: -36,
  },
] as const;

export function WornSection() {
  const root = useRef<HTMLElement>(null);

  // The prints drift past one another a little, on wide screens only.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 56rem) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-drift]", root.current).forEach((print) => {
          const drift = Number(print.dataset.drift);
          gsap.fromTo(
            print,
            { y: drift },
            { y: -drift, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.5 } },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="gallery" className="nv-worn" ref={root} aria-labelledby="worn-title">
      <div className="nv-worn-in">
        <header>
          <h2 id="worn-title" className="nv-h2">Ambar, out in the world</h2>
          <p>Small and light, for easy days and evenings out.</p>
        </header>
        {SCENES.map((scene, index) => (
          <figure key={scene.src} className="nv-print" data-drift={scene.drift}>
            <div className="nv-print-img">
              <Image
                src={scene.src}
                alt={scene.alt}
                fill
                sizes={index === 0 ? "(min-width: 56rem) 38rem, 90vw" : "(min-width: 56rem) 24rem, 90vw"}
              />
            </div>
            <figcaption><span>{scene.caption}</span></figcaption>
          </figure>
        ))}
        <p className="nv-worn-note">Styled scenes, created digitally.</p>
      </div>
    </section>
  );
}
