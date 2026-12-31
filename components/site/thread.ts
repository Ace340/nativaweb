import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Point = { x: number; y: number };

/** Page position from layout alone, so running animations do not skew it. */
export function layoutPoint(el: HTMLElement, fx: number, fy: number): Point {
  let x = el.offsetWidth * fx;
  let y = el.offsetHeight * fy;
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
}

function lengthOf(d: string) {
  const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
  probe.setAttribute("d", d);
  return probe.getTotalLength();
}

type ThreadParts = {
  path: SVGPathElement;
  section: HTMLElement;
  /** The first screen's print, which the thread hangs from. */
  print: HTMLElement | null;
  /** Where each tag is tied on, left to right. */
  ties: readonly [HTMLElement, HTMLElement];
  /** Its left edge is where the thread runs on down the page. */
  column: HTMLElement;
};

/**
 * One thread from the first screen's print, through both tags, to the foot of
 * the section. It is drawn from measured positions, so it always meets the tags.
 */
export function hangThread({ path, section, print, ties, column }: ThreadParts, animate: boolean) {
  let total = 0;
  let toTags = 0;
  let stops = [0, 0, 0];

  const measure = () => {
    const origin = layoutPoint(section, 0, 0);
    const at = (el: HTMLElement, fx: number, fy: number) => {
      const p = layoutPoint(el, fx, fy);
      return { x: p.x - origin.x, y: p.y - origin.y };
    };
    const [left, right] = [at(ties[0], 0.5, 0), at(ties[1], 0.5, 0)];
    const start = print ? at(print, 0.88, 1) : { x: section.offsetWidth * 0.88, y: 0 };
    const foot = section.offsetHeight;
    const side = Math.max(9, at(column, 0, 0).x - (column.offsetLeft > section.offsetWidth / 3 ? 32 : 11));

    const upper =
      `M${start.x} ${start.y}` +
      `C${start.x} ${start.y + (right.y - start.y) * 0.75} ${right.x + 70} ${right.y - 22} ${right.x} ${right.y}` +
      `Q${(left.x + right.x) / 2} ${left.y + 26} ${left.x} ${left.y}`;
    const drop = foot - left.y;
    path.setAttribute(
      "d",
      upper +
        `C${left.x - (left.x - side) * 0.55} ${left.y - 14} ${side} ${left.y + 10} ${side} ${left.y + drop * 0.25}` +
        `S${side} ${foot - drop * 0.2} ${side} ${foot}`,
    );

    toTags = lengthOf(upper);
    total = path.getTotalLength();
    path.style.strokeDasharray = `${total} ${total + 10}`;

    // Scroll positions at which the tip leaves the print, ties on, and reaches the foot.
    const vh = window.innerHeight;
    const first = Math.max(0, origin.y + start.y - vh * 0.85);
    const second = Math.max(first + 1, origin.y + left.y - vh * 0.62);
    stops = [first, second, Math.max(second + 1, origin.y + foot - vh * 0.7)];
  };

  const remaining = () => {
    const s = window.scrollY;
    const upper = gsap.utils.clamp(0, 1, (s - stops[0]) / (stops[1] - stops[0]));
    const lower = gsap.utils.clamp(0, 1, (s - stops[1]) / (stops[2] - stops[1]));
    return total - upper * toTags - lower * (total - toTags);
  };

  return ScrollTrigger.create({
    start: 0,
    end: "max",
    onRefresh: () => {
      measure();
      gsap.set(path, { strokeDashoffset: animate ? remaining() : 0 });
    },
    onUpdate: () => {
      if (animate) gsap.to(path, { strokeDashoffset: remaining(), duration: 0.35, ease: "power2.out", overwrite: true });
    },
  });
}
