/** The Catalog as the site tells it. Prices live on Etsy (ADR-0002, ADR-0003). */
export type Bag = {
  id: string;
  name: string;
  color: string;
  description: string;
  facts: readonly { label: string; value: string }[];
  image: { src: string; alt: string };
  etsyUrl: string;
};

export const bags: readonly Bag[] = [
  {
    id: "ambar-bag",
    name: "Ambar",
    color: "Mustard",
    description:
      "A small handbag with a raised, shell-like weave. It hangs from a short handle of large polished beads and ends in a long tassel.",
    facts: [
      { label: "Fiber", value: "Natural fique" },
      { label: "Color", value: "Mustard, from plant dyes" },
      { label: "Handle", value: "Tagua beads" },
      { label: "Finish", value: "Gold-plated accent and tassel" },
    ],
    image: {
      src: "/ambar-front.jpg",
      alt: "Ambar, a mustard fique handbag with a textured weave, a handle of large amber-colored beads and a tassel",
    },
    etsyUrl: "https://www.etsy.com/ca/listing/4619081135/mustard-handwoven-fique-handbag-artisan",
  },
  {
    id: "frida-bag",
    name: "Frida",
    color: "Fuchsia",
    description:
      "A roomy, lightweight bucket bag. A soft cotton lining draws closed at the top, and a strap of large beads drapes across the front.",
    facts: [
      { label: "Fiber", value: "Natural fique" },
      { label: "Color", value: "Fuchsia, from plant dyes" },
      { label: "Strap", value: "Tagua beads" },
      { label: "Finish", value: "Gold-plated accent and cotton lining" },
    ],
    image: {
      src: "/MainC.jpg",
      alt: "Frida, a fuchsia fique bucket bag with a white cotton lining and a strap of large polished beads",
    },
    etsyUrl: "https://www.etsy.com/ca/listing/4619057397/handwoven-iraca-palm-bag-fuchsia-summer",
  },
];
