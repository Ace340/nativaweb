"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { layoutPoint } from "@/components/site/thread";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Where the loose end of her yarn is in the photograph, as fractions of it. */
const YARN = { x: 0.778, y: 0.58 };

export function ArtisanSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      const path = section?.querySelector<SVGPathElement>("[data-yarn]");
      const photo = section?.querySelector<HTMLElement>("[data-photo]");
      if (!section || !path || !photo) return;

      // The thread runs down the margin and joins the yarn in her hands.
      let entry = 0; // how much of the thread is drawn when it crosses into the photograph
      const lay = () => {
        const origin = layoutPoint(section, 0, 0);
        const end = layoutPoint(photo, YARN.x, YARN.y);
        const [x, y] = [end.x - origin.x, end.y - origin.y];
        const edge = layoutPoint(photo, 1, 0).x - origin.x;
        const side = edge + (section.offsetWidth - edge) * 0.5;
        path.setAttribute("d", `M${side} 0C${side + 6} ${y * 0.72} ${x + (side - x) * 0.72} ${y + 74} ${x} ${y}`);
        const length = path.getTotalLength();
        entry = 0;
        while (entry < 1 && path.getPointAtLength(length * entry).x > edge) entry += 0.01;
      };
      lay();

      const mm = gsap.matchMedia();
      mm.add({ still: "(prefers-reduced-motion: reduce)", moving: "(prefers-reduced-motion: no-preference)" }, (context) => {
        if (context.conditions?.still) {
          ScrollTrigger.create({ trigger: section, onRefresh: lay });
          return;
        }
        // The thread reaching the photograph brings it up; her words follow it in.
        const reveal = gsap
          .timeline({ paused: true })
          .fromTo(photo.children, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 1.1, ease: "power2.out" })
          .fromTo(
            gsap.utils.toArray<HTMLElement>("[data-line]", section),
            { opacity: 0, x: -70 },
            { opacity: 1, x: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" },
            0.8,
          );
        gsap.fromTo(
          path,
          { strokeDashoffset: 1000 },
          {
            strokeDashoffset: 0,
            ease: "none",
            onUpdate(this: gsap.core.Tween) {
              if (this.progress() >= entry) reveal.play();
            },
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              // Finished by the time a menu link lands here, so nothing is left hidden.
              end: () => {
                const yarn = layoutPoint(photo, 0, YARN.y).y - layoutPoint(section, 0, 0).y;
                return `top ${Math.max(90, window.innerHeight * 0.58 - yarn)}px`;
              },
              invalidateOnRefresh: true,
              scrub: 0.4,
              // Arriving here from another page finishes the thread during a refresh,
              // which reports no update, so the photograph has to be brought up here too.
              onRefresh(self) {
                lay();
                if (self.progress >= entry) reveal.play();
              },
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section id="artisan" className="nv-artisan" ref={root} aria-labelledby="artisan-title">
      <div className="nv-artisan-text">
        <h2 id="artisan-title" className="nv-h2" data-line>Doña Angélica</h2>
        <p className="nv-artisan-role" data-line>Master Artisan from Cali, Colombia</p>
        <p data-line>
          She makes every Nativa bag herself, one at a time, the way her family did before her. The small variations you
          find in each one are her signature.
        </p>
        <Link href="/artisan" className="nv-btn" data-line>Read her story</Link>
      </div>
      <div className="nv-print">
        <div className="nv-artisan-photo" data-photo>
          <Image
            src="/artisan.jpg"
            alt="Doña Angélica, seated and wearing glasses, crocheting natural fiber, a small bag in progress on her lap"
            fill
            sizes="(min-width: 56rem) 34rem, 90vw"
          />
        </div>
      </div>
      <svg className="nv-thread" aria-hidden="true">
        <path data-yarn pathLength={1000} strokeDasharray="1000 1010" />
      </svg>
    </section>
  );
}
