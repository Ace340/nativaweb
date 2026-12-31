"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Bag } from "@/lib/bags";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** The other bag's swing tag, hung from a thread across the page. */
export function HangingTag({ bag }: { bag: Pick<Bag, "id" | "slug" | "name" | "kind"> }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scrollTrigger = { trigger: root.current, start: "top 78%", once: true };
        gsap.fromTo("[data-line]", { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut", scrollTrigger });
        gsap
          .timeline({ scrollTrigger, delay: 0.45 })
          .fromTo("[data-tag]", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0)
          .fromTo("[data-tag]", { rotation: 16 }, { rotation: 0, duration: 2.2, ease: "elastic.out(1.1, 0.32)" }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section className="nv-other" ref={root} aria-label={`The other bag, ${bag.name}`}>
      <svg viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
        <path data-line d="M0 6Q500 90 1000 6" pathLength={1000} strokeDasharray="1000 1010" />
      </svg>
      <Link href={`/bags/${bag.slug}`} className="nv-tag" data-bag={bag.id} data-tag>
        <span className="nv-tag-string" aria-hidden="true" />
        <span className="nv-tag-cloth">
          <span className="nv-tag-name">Meet {bag.name}</span>
        </span>
      </Link>
    </section>
  );
}
