/** The Catalog as the site tells it. Prices live on Etsy (ADR-0002, ADR-0003). */
export type Bag = {
  /** Also the Product's handle in the Direct Channel. */
  id: string;
  /** Address of its Product Page: /bags/[slug]. */
  slug: string;
  name: string;
  color: string;
  kind: string;
  description: string;
  facts: readonly { label: string; value: string }[];
  materials: readonly { name: string; text: string }[];
  /** Measurements as published on the Etsy listing. */
  size?: readonly { label: string; value: string }[];
  image: { src: string; alt: string };
  /** A digitally made mood picture; always shown with a label saying so. */
  scene?: { src: string; alt: string };
  seo: { title: string; description: string };
  etsyUrl: string;
};

/** Published in the Etsy shop, which sets them; keep the two in step. */
export const DISPATCH = "Ships from Canada within 1–2 business days.";
export const RETURNS = "Returns and exchanges are accepted within 30 days.";

const IRACA = {
  name: "Iraca palm",
  text: "A fine, flexible fiber from the young leaves of the iraca palm. In Nariño, in southern Colombia, people have worked with it since before colonial times, most famously to make hats.",
};
const LEATHER = { name: "Leather", text: "Small accents in genuine leather." };
const FIQUE = {
  name: "Fique",
  text: "A natural plant fiber drawn from the long leaves of the Furcraea plant, traditionally grown in Colombia and across the Andes.",
};
const TAGUA = { name: "Tagua beads", text: "Tagua is a hard, naturally white seed that comes from certain palm trees." };
const GOLD = { name: "Gold plating", text: "The round ntv accent on the front is plated in 24K gold." };

export const bags: readonly Bag[] = [
  {
    id: "ambar-bag",
    slug: "ambar",
    name: "Ambar",
    color: "Mustard",
    kind: "Mustard fique handbag",
    description:
      "A small handbag with a raised, shell-like crochet stitch. It hangs from a short handle of large polished beads and ends in a long tassel.",
    facts: [
      { label: "Fiber", value: "Natural fique" },
      { label: "Color", value: "Mustard, from plant dyes" },
      { label: "Handle", value: "Tagua beads" },
      { label: "Finish", value: "Gold-plated accent and tassel" },
    ],
    materials: [
      FIQUE,
      { name: "Plant dyes", text: "Ambar’s mustard color comes from plants." },
      { name: "Cotton", text: "A soft cotton lining." },
      TAGUA,
      LEATHER,
      GOLD,
    ],
    size: [
      { label: "Body", value: "7 in long, 6.9 in wide (18 × 17.5 cm)" },
      { label: "Diameter", value: "4 in (10 cm)" },
      { label: "Handle", value: "5 in high (13 cm)" },
      { label: "Total height", value: "18 in (46 cm)" },
    ],
    seo: {
      title: "Ambar, Mustard Crochet Fique Handbag",
      description:
        "Ambar is a small mustard handbag crocheted by hand in Colombia from natural fique fiber, with plant dyes, a tagua bead handle and a long tassel. Ships from Canada.",
    },
    scene: {
      src: "/gallery3.jpg",
      alt: "A woman in a white linen shirt and blue trousers holding Ambar by its beaded handle",
    },
    image: {
      src: "/ambar-front.jpg",
      alt: "Ambar, a mustard fique handbag in a textured crochet stitch, a handle of large amber-colored beads and a tassel",
    },
    etsyUrl: "https://www.etsy.com/ca/listing/4619081135/mustard-handwoven-fique-handbag-artisan",
  },
  {
    id: "frida-bag",
    slug: "frida",
    name: "Frida",
    color: "Fuchsia",
    kind: "Fuchsia iraca palm bucket bag",
    description:
      "A roomy, lightweight bucket bag, woven round from the base up. A soft cotton lining draws closed at the top, and a strap of large beads drapes across the front.",
    facts: [
      { label: "Fiber", value: "Natural iraca palm" },
      { label: "Color", value: "Fuchsia, from plant dyes" },
      { label: "Strap", value: "Tagua beads" },
      { label: "Finish", value: "Gold-plated accent and cotton lining" },
    ],
    materials: [
      IRACA,
      { name: "Plant dyes", text: "Frida’s fuchsia color comes from plants." },
      { name: "Cotton", text: "A soft white cotton lining that draws closed at the top." },
      TAGUA,
      LEATHER,
      GOLD,
    ],
    seo: {
      title: "Frida, Handwoven Iraca Palm Bucket Bag",
      description:
        "Frida is a roomy fuchsia bucket bag woven by hand in Colombia from natural iraca palm, with plant dyes, a cotton lining and a tagua bead strap. Ships from Canada.",
    },
    image: {
      src: "/MainC.jpg",
      alt: "Frida, a fuchsia bucket bag woven from iraca palm, with a white cotton lining and a strap of large polished beads",
    },
    etsyUrl: "https://www.etsy.com/ca/listing/4619057397/handwoven-iraca-palm-bag-fuchsia-summer",
  },
];
