import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CrochetVideo } from "@/components/site/crochet-video";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { bags } from "@/lib/bags";
import { config } from "@/lib/config";
import { isShopEnabled } from "@/lib/flags";
import { SITE_NAME } from "@/lib/site";

const title = "Doña Angélica, Master Artisan from Cali, Colombia";
const description =
  "Meet Doña Angélica, who makes every Nativa bag by hand, a craft her family practiced before her. And meet her materials: fique, iraca palm, tagua and plant dyes.";
const portrait = {
  src: "/angelica-portrait.jpg",
  alt: "Doña Angélica smiling, with a crochet hook and natural fiber in her hands",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/artisan" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/artisan",
    title,
    description,
    images: [{ url: portrait.src, alt: portrait.alt }],
  },
};

const HANDS = [
  {
    src: "/hands-hook.jpg",
    alt: "Two hands crocheting a strap of natural fiber, a cream and navy bag resting below",
    caption: "Starting a strap",
  },
  {
    src: "/hands-ambar.jpg",
    alt: "Two hands crocheting mustard yellow fiber into a shell pattern",
    caption: "Ambar’s shell stitch",
  },
  {
    src: "/hands-crochet.jpg",
    alt: "Close view of a hook pulling natural fiber through a stitch",
    caption: "One stitch at a time",
  },
] as const;

const MATERIALS = [
  {
    name: "Fique",
    text: "A strong natural fiber from the long leaves of the Furcraea plant, native to the Andes. In Colombia it has long been made into nets, hammocks, sacks and bags. She crochets Ambar with it.",
  },
  {
    name: "Iraca palm",
    text: "A fine, flexible fiber from the young leaves of the iraca palm, worked in southern Colombia since before colonial times and best known for its hats. She weaves Frida from it.",
  },
  {
    name: "Plant dyes",
    text: "The color comes from plants: mustard for Ambar, fuchsia for Frida.",
  },
  {
    name: "Tagua",
    text: "The seed of certain South and Central American palms. Dried, it turns hard and white, which is why it’s also called vegetable ivory. Ours become the large beads.",
  },
  { name: "Gold plating", text: "The round ntv accent on the front of each bag is plated in 24K gold." },
] as const;

export default function ArtisanPage() {
  const shopEnabled = isShopEnabled();
  const { instagramUrl } = config.socialMedia;

  return (
    <div className="nv">
      <SiteNav shopEnabled={shopEnabled} />
      <main>
        <section className="nv-maker" aria-labelledby="maker-title">
          <div>
            <h1 id="maker-title">Doña Angélica</h1>
            <p className="nv-maker-role">Master Artisan from Cali, Colombia</p>
            <p>Every Nativa bag passes through one pair of hands. Doña Angélica makes each of them herself, from start to finish.</p>
          </div>
          <figure className="nv-print">
            <div className="nv-print-img">
              <Image src={portrait.src} alt={portrait.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 56rem) 34rem, 90vw" />
            </div>
          </figure>
        </section>

        <section className="nv-family" aria-labelledby="family-title">
          <div className="nv-family-in">
            <CrochetVideo />
            <div>
              <h2 id="family-title" className="nv-h2">A craft her family handed down</h2>
              <p>This work is part of her heritage. Her family did it before her, and she carries the tradition on in every bag.</p>
              <p>There are no machines. Two hands, natural fiber and time are enough, which is why no two bags are exactly alike.</p>
            </div>
          </div>
        </section>

        <section className="nv-hands" aria-labelledby="hands-title">
          <h2 id="hands-title" className="nv-h2">Making them, she says, makes her happy</h2>
          <div>
            {HANDS.map((photo) => (
              <figure key={photo.src} className="nv-print">
                <div className="nv-print-img">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 56rem) 27rem, 90vw" />
                </div>
                <figcaption><span>{photo.caption}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="nv-materials" aria-labelledby="materials-title">
          <div className="nv-materials-in">
            <h2 id="materials-title" className="nv-h2">What she works with</h2>
            <dl>
              {MATERIALS.map((material) => (
                <div key={material.name}>
                  <dt>{material.name}</dt>
                  <dd>{material.text}</dd>
                </div>
              ))}
            </dl>
            <Link href="/#how-its-made" className="nv-link">See how a bag is made</Link>
          </div>
        </section>

        <section className="nv-made" aria-labelledby="made-title">
          <h2 id="made-title" className="nv-h2">The bags she makes</h2>
          <div>
            {bags.map((bag) => (
              <Link key={bag.id} href={`/bags/${bag.slug}`} className="nv-print" data-bag={bag.id}>
                <span className="nv-print-img">
                  <Image src={bag.image.src} alt={bag.image.alt} fill sizes="(min-width: 56rem) 24rem, 90vw" />
                </span>
                <span className="nv-made-name">
                  <span>{bag.name}</span>
                  <span>{bag.kind}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter shopEnabled={shopEnabled} instagramUrl={instagramUrl} />
    </div>
  );
}
