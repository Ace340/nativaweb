import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HangingTag } from "@/components/site/hanging-tag";
import { SiteFooter } from "@/components/site/site-footer";
import { StructuredData } from "@/components/site/structured-data";
import { SiteNav } from "@/components/site/site-nav";
import { bags, DISPATCH, RETURNS } from "@/lib/bags";
import { config } from "@/lib/config";
import { isShopEnabled } from "@/lib/flags";
import { bagData, pageMetadata } from "@/lib/seo";

type BagPageProps = { params: Promise<{ slug: string }> };

// The Catalog is fixed at build time; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return bags.map(({ slug }) => ({ slug }));
}

const findBag = async (params: BagPageProps["params"]) => {
  const { slug } = await params;
  return bags.find((bag) => bag.slug === slug);
};

export async function generateMetadata({ params }: BagPageProps): Promise<Metadata> {
  const bag = await findBag(params);
  if (!bag) return {};
  return pageMetadata({
    path: `/bags/${bag.slug}`,
    ...bag.seo,
    share: { file: `${bag.slug}.jpg`, alt: bag.image.alt },
  });
}

/** Product Page (ADR-0003): tells the Product's story and links to its Etsy listing. No prices. */
export default async function BagPage({ params }: BagPageProps) {
  const bag = await findBag(params);
  if (!bag) notFound();
  const other = bags.find(({ id }) => id !== bag.id)!;
  const shopEnabled = isShopEnabled();
  const { instagramUrl } = config.socialMedia;

  return (
    <div className="nv">
      <StructuredData data={bagData(bag)} />
      <SiteNav shopEnabled={shopEnabled} />
      <main>
        <section className="nv-bag" aria-labelledby="bag-title">
          <div className="nv-stack" data-bag={bag.id}>
            <div className="nv-print-shape" aria-hidden="true" />
            <figure className="nv-print" data-front="true">
              <div className="nv-print-img" data-bag={bag.id}>
                <Image
                  src={bag.image.src}
                  alt={bag.image.alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 56rem) 32rem, 85vw"
                />
              </div>
              <figcaption>
                <span>{bag.name}</span>
                <span>{bag.color}</span>
              </figcaption>
            </figure>
          </div>
          <div className="nv-bag-text">
            <Link href="/#products" className="nv-link">All bags</Link>
            <h1 id="bag-title">{bag.name}</h1>
            <p className="nv-bag-kind">{bag.kind}</p>
            <p>{bag.description}</p>
            {bag.size ? (
              <dl className="nv-size" aria-label="Size">
                {bag.size.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <div className="nv-actions">
              {/* Etsy Channel link (ADR-0002), tagged so Etsy Stats credits the site. */}
              <a
                href={`${bag.etsyUrl}?utm_source=nativaweb&utm_medium=product_page`}
                target="_blank"
                rel="noopener noreferrer"
                className="nv-btn nv-btn-solid"
              >
                See {bag.name} on Etsy
              </a>
            </div>
            <p className="nv-bag-note">{DISPATCH} {RETURNS} Etsy takes care of checkout and shows the shipping cost for your address.</p>
          </div>
        </section>

        <section className="nv-materials" aria-labelledby="materials-title">
          <div className="nv-materials-in">
            <h2 id="materials-title" className="nv-h2">What {bag.name} is made of</h2>
            <dl>
              {bag.materials.map((material) => (
                <div key={material.name}>
                  <dt>{material.name}</dt>
                  <dd>{material.text}</dd>
                </div>
              ))}
            </dl>
            <Link href="/#how-its-made" className="nv-link">See how it’s made</Link>
          </div>
        </section>

        <section className="nv-care" data-scene={Boolean(bag.scene)} aria-labelledby="care-title">
          <div>
            <h2 id="care-title" className="nv-h2">Using and caring for {bag.name}</h2>
            <p>Best for light to moderate use, such as casual outings, beach trips and summer days, rather than heavy loads.</p>
            <p>Spot clean with a soft cloth. To protect the natural fiber, don’t soak it, and keep it away from harsh chemicals and long hours in the sun.</p>
            <p>
              <Link href="/artisan" className="nv-link">Doña Angélica</Link> makes every bag by hand, so yours will vary
              slightly in pattern and texture from the one pictured.
            </p>
          </div>
          {bag.scene ? (
            <figure className="nv-print">
              <div className="nv-print-img">
                <Image src={bag.scene.src} alt={bag.scene.alt} fill sizes="(min-width: 56rem) 28rem, 90vw" />
              </div>
              <figcaption><span>Styled scene, created digitally</span></figcaption>
            </figure>
          ) : null}
        </section>

        <section className="nv-gallery" aria-labelledby="gallery-title">
          <h2 id="gallery-title" className="nv-h2">{bag.name} up close</h2>
          <ul>
            {bag.gallery.map((photo) => (
              <li key={photo.src}>
                <figure className="nv-print">
                  <div className="nv-print-img">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 56rem) 40vw, 80vw" />
                  </div>
                  <figcaption><span>{photo.caption}</span></figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <HangingTag bag={{ id: other.id, slug: other.slug, name: other.name, kind: other.kind }} />
      </main>
      <SiteFooter shopEnabled={shopEnabled} instagramUrl={instagramUrl} />
    </div>
  );
}
