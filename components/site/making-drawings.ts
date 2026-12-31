/**
 * The making steps as thread drawings. Every drawing is 600 x 400, and its
 * thread enters at the left edge and leaves at the right at the same height, so
 * drawings set side by side read as one unbroken line. After the dye pot the
 * thread becomes two: mustard for Ambar, fuchsia for Frida.
 */
type Ink = "natural" | "mustard" | "fuchsia";

export type Stroke = {
  d: string;
  ink: Ink;
  /** When it is drawn, as [start, length] of the step's progress. */
  at: readonly [number, number];
  fine?: boolean;
};
export type Dot = { cx: number; cy: number; rx: number; ry: number; ink: Ink; solid?: boolean };
export type Drawing = { strokes: readonly Stroke[]; dots?: readonly Dot[] };

const n = (value: number) => Math.round(value * 10) / 10;
const range = (count: number) => Array.from({ length: count }, (_, i) => i);
const rad = (deg: number) => (deg * Math.PI) / 180;

/** A fique plant: a fan of long pointed leaves in one stroke. */
function plant(): Drawing {
  const angles = [168, 150, 131, 111, 90, 69, 49, 30, 12];
  const base = (i: number) => ({ x: 262 + (76 * i) / angles.length, y: 290 - 12 * Math.sin((Math.PI * i) / angles.length) });
  let d = "M0 290H262";
  const veins: string[] = [];
  angles.forEach((angle, i) => {
    const [from, to] = [base(i), base(i + 1)];
    const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
    const length = 165 + 65 * Math.sin(rad(angle));
    const [ux, uy] = [Math.cos(rad(angle)), -Math.sin(rad(angle))];
    const tip = { x: mid.x + ux * length, y: mid.y + uy * length };
    const bulge = (side: number, along: number) =>
      `${n(mid.x + ux * length * along + uy * 17 * side)} ${n(mid.y + uy * length * along - ux * 17 * side)}`;
    d += `C${bulge(1, 0.2)} ${bulge(1, 0.62)} ${n(tip.x)} ${n(tip.y)}`;
    d += `C${bulge(-1, 0.62)} ${bulge(-1, 0.2)} ${n(to.x)} ${n(to.y)}`;
    veins.push(`M${n(mid.x + ux * length * 0.25)} ${n(mid.y + uy * length * 0.25)}L${n(mid.x + ux * length * 0.8)} ${n(mid.y + uy * length * 0.8)}`);
  });
  return {
    strokes: [
      { d: `${d}H600`, ink: "natural", at: [0, 1] },
      { d: veins.join(""), ink: "natural", at: [0.45, 0.5], fine: true },
    ],
  };
}

/** Washed fiber looped over a line. */
function drying(): Drawing {
  let d = "M0 290C70 290 60 96 130 96";
  range(9).forEach((i) => {
    const x = 146 + i * 36;
    const foot = 236 + 16 * Math.sin(i * 1.7);
    d += `C${x} 96 ${x - 3} 120 ${x - 3} ${n(foot)}C${x - 3} ${n(foot + 22)} ${x + 15} ${n(foot + 22)} ${x + 15} ${n(foot)}C${x + 15} 120 ${x + 13} 96 ${x + 26} 96`;
  });
  return {
    strokes: [
      { d: `${d}C540 96 530 290 600 290`, ink: "natural", at: [0, 1] },
      { d: "M112 104H488", ink: "natural", at: [0.1, 0.7], fine: true },
      { d: "M150 322q15-13 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0M195 346q15-13 30 0t30 0t30 0t30 0t30 0t30 0t30 0", ink: "natural", at: [0.3, 0.6], fine: true },
    ],
  };
}

/** Thread winding onto a spindle. */
function spinning(): Drawing {
  const turns = 11;
  let d = "M0 290C90 290 130 268 236 262";
  range(turns).forEach((i) => {
    const y = 262 - i * 15;
    const half = (k: number) => 22 + 44 * Math.sin((Math.PI * (k + 0.6)) / (turns + 0.6));
    const right = half(i);
    const left = half(i + 1);
    d += `C${n(300 - right * 0.4)} ${y + 13} ${n(300 + right)} ${y + 12} ${n(300 + right)} ${y}`;
    d += `C${n(300 + right)} ${y - 10} ${n(300 - left)} ${y - 4} ${n(300 - left)} ${y - 15}`;
  });
  return {
    strokes: [
      { d: `${d}C290 70 330 78 380 92C500 126 470 290 600 290`, ink: "natural", at: [0, 1] },
      { d: "M300 42V92M300 276V372M236 312a64 13 0 1 0 128 0a64 13 0 1 0-128 0", ink: "natural", at: [0.15, 0.6], fine: true },
    ],
  };
}

/** One natural thread goes into the pot; two colored ones come out. */
function dyeing(): Drawing {
  return {
    strokes: [
      { d: "M0 290C90 290 60 84 160 84C236 84 250 130 250 226", ink: "natural", at: [0, 0.45] },
      { d: "M182 222a118 24 0 1 0 236 0a118 24 0 1 0-236 0M182 222C176 300 200 356 246 362H354C400 356 424 300 418 222M182 244C150 236 148 282 187 284M418 244C450 236 452 282 413 284", ink: "natural", at: [0.1, 0.5], fine: true },
      { d: "M302 228C302 60 350 48 420 66C540 98 490 270 600 270", ink: "mustard", at: [0.45, 0.55] },
      { d: "M344 226C344 110 366 98 412 110C500 134 462 310 600 310", ink: "fuchsia", at: [0.45, 0.55] },
    ],
  };
}

/** Each color makes its own cloth: crocheted shells for Ambar, a weave for Frida. */
function shaping(): Drawing {
  let shells = "M0 270C40 270 60 262 84 262";
  range(7).forEach((row) => {
    const y = 262 - row * 26;
    const dir = row % 2 ? -1 : 1;
    range(6).forEach(() => { shells += `q${15 * dir}-34 ${30 * dir} 0`; });
    if (row < 6) shells += `c${14 * dir} 0 ${14 * dir}-26 0-26`;
    else shells += `C290 ${y - 40} 400 52 470 52C570 52 540 270 600 270`;
  });
  let rows = "M0 310C120 310 220 316 330 292";
  range(13).forEach((row) => {
    const dir = row % 2 ? -1 : 1;
    rows += `h${170 * dir}`;
    if (row < 12) rows += `c${9 * dir} 0 ${9 * dir}-15 0-15`;
  });
  return {
    strokes: [
      { d: shells, ink: "mustard", at: [0, 1] },
      { d: `${rows}C556 112 520 310 600 310`, ink: "fuchsia", at: [0, 1] },
      { d: range(9).map((i) => `M${345 + i * 17.5} 304V100`).join(""), ink: "natural", at: [0.15, 0.7], fine: true },
    ],
  };
}

/** The two finished bags. */
function finishing(): Drawing {
  const handle = range(9).map((i): Dot => {
    const angle = rad(200 - i * 27.5);
    return { cx: n(170 + 48 * Math.cos(angle)), cy: n(104 - 58 * Math.sin(angle)), rx: 11, ry: 11, ink: "mustard", solid: true };
  });
  const strap = range(11).map((i): Dot => {
    const t = i / 10;
    const size = 9 + 5 * Math.abs(1 - 2 * t);
    return { cx: n(346 + 168 * t), cy: n(200 + 128 * Math.sin(Math.PI * t)), rx: n(size), ry: n(size), ink: i % 3 === 1 ? "natural" : "fuchsia", solid: true };
  });
  return {
    strokes: [
      { d: "M0 270C60 270 90 300 128 300L108 144q12-15 25 0t25 0t25 0t25 0t25 0L214 300H128", ink: "mustard", at: [0, 0.65] },
      { d: "M117 200q14-18 28 0t28 0t28 0t26 0M121 236q13-18 26 0t26 0t26 0t24 0M125 270q12-18 24 0t24 0t24 0t20 0", ink: "mustard", at: [0.3, 0.4], fine: true },
      { d: "M171 300V318M171 318L157 366M171 318L164 370M171 318V372M171 318L178 370M171 318L185 366", ink: "mustard", at: [0.55, 0.3], fine: true },
      { d: "M0 310C60 310 90 392 190 392C290 392 300 330 362 330L352 152a78 16 0 1 0 156 0a78 16 0 1 0-156 0M508 152L498 330H362", ink: "fuchsia", at: [0, 0.75] },
      { d: "M356 214H504M359 254H501M361 294H499", ink: "fuchsia", at: [0.45, 0.3], fine: true },
      { d: "M362 142C376 96 396 128 404 96C414 124 424 78 432 92C440 74 450 124 462 98C468 128 490 100 500 142", ink: "natural", at: [0.55, 0.3], fine: true },
    ],
    dots: [
      ...handle,
      ...strap,
      { cx: 171, cy: 176, rx: 11, ry: 11, ink: "natural", solid: true },
      { cx: 430, cy: 192, rx: 12, ry: 12, ink: "natural", solid: true },
    ],
  };
}

export const drawings = { plant: plant(), drying: drying(), spinning: spinning(), dyeing: dyeing(), shaping: shaping(), finishing: finishing() };
