"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { bags } from "@/lib/bags";
import { hangThread } from "@/components/site/thread";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const REDUCED = "(prefers-reduced-motion: reduce)";
/** How the print that is not showing sits behind the one that is (also in nativa.css). */
const BEHIND = { x: 0, y: 0, xPercent: 7, yPercent: 2, rotation: 4.5 };
const FRONT = { x: 0, y: 0, xPercent: 0, yPercent: 0, rotation: 0 };

type BagsSectionProps = {
  /** Direct Channel gate (ADR-0002): read server-side, passed down. */
  shopEnabled: boolean;
};

export function BagsSection({ shopEnabled }: BagsSectionProps) {
  const root = useRef<HTMLElement>(null);
  const shown = useRef(0);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const section = root.current;
      const path = section?.querySelector<SVGPathElement>("[data-thread]");
      const column = section?.querySelector<HTMLElement>("[data-thread-column]");
      const [left, right] = gsap.utils.toArray<HTMLElement>("[data-tag]", section);
      if (!section || !path || !column || !left || !right) return;

      const print = document.querySelector<HTMLElement>("[data-thread-start]");
      const mm = gsap.matchMedia();
      mm.add({ reduced: REDUCED, moving: "(prefers-reduced-motion: no-preference)" }, (context) => {
        const moving = Boolean(context.conditions?.moving);
        hangThread({ path, section, print, ties: [left, right], column }, moving);
        if (!moving) return;

        // The tags drop on as the thread reaches them, then swing to rest.
        gsap
          .timeline({ scrollTrigger: { trigger: left, start: "top 64%", once: true } })
          .fromTo([right, left], { opacity: 0 }, { opacity: 1, duration: 0.2, stagger: 0.14 }, 0)
          .fromTo(
            [right, left],
            { rotation: (i: number) => (i ? -16 : 18) },
            { rotation: 0, duration: 2.2, ease: "elastic.out(1.1, 0.32)", stagger: 0.14 },
            0,
          );
      });
    },
    { scope: root },
  );

  // Trade the two prints: the front one slides out and tucks in behind.
  useGSAP(
    () => {
      const previous = shown.current;
      if (previous === active) return;
      shown.current = active;

      const prints = gsap.utils.toArray<HTMLElement>("[data-print]", root.current);
      const [outgoing, incoming] = [prints[previous], prints[active]];
      const lines = gsap.utils.toArray<HTMLElement>(`#panel-${bags[active].id} [data-line]`, root.current);
      const tag = gsap.utils.toArray<HTMLElement>("[data-tag]", root.current)[active];
      gsap.killTweensOf([...prints, ...lines]);

      if (window.matchMedia(REDUCED).matches) {
        gsap.set(outgoing, { ...BEHIND, zIndex: 1 });
        gsap.set(incoming, { ...FRONT, zIndex: 2 });
        gsap.set(lines, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(outgoing, { zIndex: 2 });
      gsap.set(incoming, { zIndex: 1 });
      gsap.to(outgoing, { x: 0, y: 0, xPercent: -62, yPercent: 0, rotation: -7, duration: 0.38, ease: "power2.inOut" });
      gsap.set(outgoing, { zIndex: 1, delay: 0.38 });
      gsap.set(incoming, { zIndex: 2, delay: 0.38 });
      gsap.to(outgoing, { ...BEHIND, duration: 0.6, delay: 0.38, ease: "power3.out" });
      gsap.to(incoming, { ...FRONT, duration: 0.7, delay: 0.2, ease: "power3.out" });
      gsap.fromTo(lines, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.15, stagger: 0.06, ease: "power3.out" });
      gsap.fromTo(
        tag,
        { rotation: 7 },
        { rotation: 0, opacity: 1, duration: 1.5, ease: "elastic.out(1.1, 0.35)", overwrite: true },
      );
    },
    { scope: root, dependencies: [active] },
  );

  const onKeyDown = (event: KeyboardEvent) => {
    const last = bags.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`tag-${bags[next].id}`)?.focus();
  };

  return (
    <section id="products" className="nv-bags" ref={root} aria-labelledby="bags-title">
      <svg className="nv-thread" aria-hidden="true">
        <path data-thread />
      </svg>

      <h2 id="bags-title" className="nv-h2">Meet Ambar and&nbsp;Frida</h2>

      <div className="nv-tags" role="tablist" aria-label="Choose a bag" onKeyDown={onKeyDown}>
        {bags.map((bag, index) => (
          <button
            key={bag.id}
            type="button"
            role="tab"
            id={`tag-${bag.id}`}
            aria-selected={index === active}
            aria-controls={`panel-${bag.id}`}
            tabIndex={index === active ? 0 : -1}
            className="nv-tag"
            data-bag={bag.id}
            data-tag
            onClick={() => setActive(index)}
          >
            <span className="nv-tag-string" aria-hidden="true" />
            <span className="nv-tag-cloth">
              <span className="nv-tag-name">{bag.name}</span>
              <span className="nv-tag-note" aria-hidden="true">{index === active ? "Showing" : "See this bag"}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="nv-stack" data-bag={bags[active].id}>
        <div className="nv-print-shape" aria-hidden="true" />
        {bags.map((bag, index) => (
          <figure
            key={bag.id}
            className="nv-print"
            data-print
            data-front={index === 0}
            aria-hidden={index !== active}
          >
            <div className="nv-print-img" data-bag={bag.id}>
              <Image src={bag.image.src} alt={bag.image.alt} fill sizes="(min-width: 56rem) 28rem, 85vw" />
            </div>
            <figcaption>
              <span>{bag.name}</span>
              <span>{bag.color}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="nv-panels" data-thread-column>
        {bags.map((bag, index) => (
          <div
            key={bag.id}
            role="tabpanel"
            id={`panel-${bag.id}`}
            aria-labelledby={`tag-${bag.id}`}
            className="nv-panel"
            data-active={index === active}
          >
            <h3 data-line>{bag.name}</h3>
            <p data-line>{bag.description}</p>
            <dl data-line>
              {bag.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="nv-actions" data-line>
              {/* Etsy Channel link (ADR-0002), tagged so Etsy Stats credits the site. */}
              <a
                href={`${bag.etsyUrl}?utm_source=nativaweb&utm_medium=product_card`}
                target="_blank"
                rel="noopener noreferrer"
                className="nv-btn nv-btn-solid"
              >
                See {bag.name} on Etsy
              </a>
              <Link href={`/bags/${bag.slug}`} className="nv-link">More about {bag.name}</Link>
              {shopEnabled ? <Link href={`/shop/${bag.id}`} className="nv-link">Details</Link> : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
