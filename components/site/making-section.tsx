"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { drawings, type Drawing } from "@/components/site/making-drawings";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STEPS: readonly { title: string; text: string; drawing: Drawing }[] = [
  {
    title: "Cut the leaves",
    text: "Ambar begins with fique, a fiber drawn from long Andean leaves. Frida begins with the young leaves of the iraca palm.",
    drawing: drawings.plant,
  },
  { title: "Wash and dry", text: "The raw fiber is washed, then hung until it dries.", drawing: drawings.drying },
  { title: "Spin the thread", text: "Fique is twisted by hand into thread for Ambar. Iraca stays in long, fine strands for Frida.", drawing: drawings.spinning },
  {
    title: "Dye with plants",
    text: "Plant dyes turn the fique mustard for Ambar and the iraca fuchsia for Frida.",
    drawing: drawings.dyeing,
  },
  {
    title: "Crochet and weave",
    text: "Ambar is crocheted in rows of small shells. Frida is woven round and round, from the base up.",
    drawing: drawings.shaping,
  },
  {
    title: "Finish by hand",
    text: "Tagua beads, made from the seeds of a palm, and a gold-plated accent go on last. Ambar gets a tassel, Frida a cotton lining.",
    drawing: drawings.finishing,
  },
];

/** Where across the screen the thread's tip stays while the steps move past it. */
const TIP = "72%";

/** Draws one step's thread as `trigger` passes. */
function drawStep(step: HTMLElement, scrollTrigger: ScrollTrigger.Vars) {
  const q = gsap.utils.selector(step);
  const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger });
  for (const stroke of q<SVGPathElement>("[data-at]")) {
    const [at, length] = stroke.dataset.at!.split(" ").map(Number);
    tl.fromTo(stroke, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: length }, at);
  }
  const dots = q("[data-dot]");
  if (dots.length) {
    tl.fromTo(
      dots,
      { scale: 0, transformOrigin: "50% 50%" },
      { scale: 1, duration: 0.12, stagger: 0.012, ease: "back.out(2)" },
      0.6,
    );
  }
  tl.fromTo(q("[data-step-text]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.22 }, 0.08);
  tl.set({}, {}, 1);
}

export function MakingSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      const stage = section?.querySelector<HTMLElement>("[data-stage]");
      const strip = section?.querySelector<HTMLElement>("[data-strip]");
      const lead = section?.querySelector<SVGPathElement>("[data-lead]");
      if (!section || !stage || !strip || !lead) return;
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]", section);
      const mm = gsap.matchMedia();

      // Wide screens: the section holds still and the steps travel past.
      mm.add("(min-width: 56rem) and (min-height: 36rem) and (prefers-reduced-motion: no-preference)", () => {
        section.dataset.pinned = "true";
        const distance = () => strip.scrollWidth - window.innerWidth;

        // Picks the thread up where the bags section lets it go.
        const layLead = () => {
          const above = document.querySelector<SVGPathElement>("[data-thread]");
          const length = above?.getAttribute("d") ? above.getTotalLength() : 0;
          const x = above && length
            ? above.getPointAtLength(length).x + above.ownerSVGElement!.getBoundingClientRect().left
            : window.innerWidth * 0.5;
          const drawing = steps[0].querySelector("svg")!;
          const end = { x: steps[0].offsetLeft, y: strip.offsetTop + drawing.clientHeight * (290 / 400) };
          lead.setAttribute(
            "d",
            `M${x} 0C${x} ${end.y * 0.55} ${end.x - 330} ${end.y * 0.6} ${end.x - 330} ${end.y * 0.86}S${end.x - 160} ${end.y} ${end.x} ${end.y}`,
          );
        };

        const travel = gsap.to([strip, lead], {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: stage,
            scrub: 0.5,
            invalidateOnRefresh: true,
            onRefresh: layLead,
          },
        });
        layLead();
        // It draws in on the way down; once the section holds, its tail is pulled
        // through quickly so it never crosses the heading.
        const approach = window.innerHeight * 0.7;
        const pull = 120;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: section, start: `top ${approach}px`, end: `+=${approach + pull}`, scrub: true },
          })
          .fromTo(lead, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: approach })
          .to(lead, { strokeDashoffset: -480, duration: pull });
        steps.forEach((step) =>
          drawStep(step, { trigger: step, containerAnimation: travel, start: `left ${TIP}`, end: `right ${TIP}`, scrub: true }),
        );
        return () => {
          delete section.dataset.pinned;
        };
      });

      // Phones and short windows: a plain list, each step drawing itself in turn.
      mm.add("((max-width: 55.99rem) or (max-height: 35.99rem)) and (prefers-reduced-motion: no-preference)", () => {
        steps.forEach((step) => drawStep(step, { trigger: step, start: "top 82%", end: "top 28%", scrub: 0.4 }));
      });
    },
    { scope: root },
  );

  return (
    <section id="how-its-made" className="nv-making" ref={root} aria-labelledby="making-title">
      <div className="nv-making-stage" data-stage>
        <svg className="nv-making-lead" aria-hidden="true">
          <path data-lead pathLength={1000} strokeDasharray="1000 1010" />
        </svg>
        <header>
          <h2 id="making-title" className="nv-h2">How a Nativa bag is made</h2>
          <p>No machines, from the leaf to the last bead.</p>
        </header>
        <ol className="nv-making-strip" data-strip>
          {STEPS.map((step, index) => (
            <li key={step.title} data-step>
              <svg viewBox="0 0 600 400" aria-hidden="true">
                {step.drawing.strokes.map((stroke) => (
                  <path
                    key={stroke.d}
                    d={stroke.d}
                    pathLength={1000}
                    strokeDasharray="1000 1010"
                    data-ink={stroke.ink}
                    data-fine={stroke.fine}
                    data-at={stroke.at.join(" ")}
                  />
                ))}
                {step.drawing.dots?.map((dot) => (
                  <ellipse
                    key={`${dot.cx}-${dot.cy}`}
                    cx={dot.cx}
                    cy={dot.cy}
                    rx={dot.rx}
                    ry={dot.ry}
                    data-ink={dot.ink}
                    data-dot
                  />
                ))}
              </svg>
              <div className="nv-making-text" data-step-text>
                <h3><span aria-hidden="true">{index + 1}</span>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
