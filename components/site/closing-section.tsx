"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EMBLEM_OFFSETS, EMBLEM_OUTLINE, wordmarkPaths } from "@/components/brand/logo-paths";
import { ETSY_SHOP_URL } from "@/lib/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ClosingSectionProps = {
  /** Direct Channel gate (ADR-0002): read server-side, passed down. */
  shopEnabled: boolean;
  instagramUrl: string;
};

/** The thread comes in from above and runs straight on into the Emblem's outline. */
const THREAD = EMBLEM_OUTLINE.replace("M456 142", "M150 -900C150 -300 120 142 456 142").replace("Z", "");

export function ClosingSection({ shopEnabled, instagramUrl }: ClosingSectionProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ scrollTrigger: { trigger: "[data-emblem]", start: "top 88%", end: "bottom 92%", scrub: 0.5 } })
          .fromTo("[data-outline]", { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 1, ease: "none" })
          .fromTo("[data-ntv]", { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.08, ease: "power2.out" }, 0.5);
      });
    },
    { scope: root },
  );

  return (
    <section className="nv-closing" ref={root} aria-labelledby="closing-title">
      <div className="nv-closing-in">
        <div>
          <h2 id="closing-title" className="nv-h2">Find the one that’s yours</h2>
          <p>{shopEnabled ? "Ambar and Frida are in our shop." : "Ambar and Frida are in our Etsy shop."}</p>
          <div className="nv-actions">
            {shopEnabled ? (
              <Link href="/shop" className="nv-btn nv-btn-lime">Visit the shop</Link>
            ) : (
              <a
                href={`${ETSY_SHOP_URL}?utm_source=nativaweb&utm_medium=closing`}
                target="_blank"
                rel="noopener noreferrer"
                className="nv-btn nv-btn-lime"
              >
                Visit our Etsy shop
              </a>
            )}
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="nv-link">
              Follow us on Instagram
            </a>
          </div>
        </div>
        <svg viewBox="-8 134 930 932" aria-hidden="true" data-emblem>
          <path data-outline d={THREAD} pathLength={1000} strokeDasharray="1000 1010" />
          {(["n", "t", "v"] as const).map((letter) => (
            <g key={letter} transform={`translate(${letter === "n" ? 0 : EMBLEM_OFFSETS[letter].x} 0)`}>
              <path data-ntv d={wordmarkPaths[letter]} />
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
