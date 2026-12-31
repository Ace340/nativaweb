import type { Metadata } from "next";
import { bags, type Bag } from "@/lib/bags";
import { config } from "@/lib/config";
import { ETSY_SHOP_URL, SITE_NAME, SITE_URL } from "@/lib/site";

type PageSeo = {
  path: string;
  title: string;
  description: string;
  /** File in /public/share, 1200 x 630. */
  share: { file: string; alt: string };
};

/** What one page tells search engines and the apps its link is shared in. */
export function pageMetadata({ path, title, description, share }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_CA",
      url: path,
      title,
      description,
      images: [{ url: `/share/${share.file}`, width: 1200, height: 630, alt: share.alt }],
    },
    twitter: { card: "summary_large_image" },
  };
}

const absolute = (path: string) => new URL(path, SITE_URL).href;
const BRAND_ID = `${SITE_URL}/#brand`;
const ARTISAN_ID = `${SITE_URL}/artisan#dona-angelica`;

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

const brand = () => ({
  "@type": "Organization",
  "@id": BRAND_ID,
  name: "Nativa",
  // The domain and older links spell it this way; people search for both.
  alternateName: ["Nativa Handbags", "Naitive", "NTV"],
  url: absolute("/"),
  logo: absolute("/share/logo.png"),
  description: "Handbags made by hand in Colombia from natural fique and iraca palm.",
  sameAs: [ETSY_SHOP_URL, config.socialMedia.instagramUrl],
});

const artisan = () => ({
  "@type": "Person",
  "@id": ARTISAN_ID,
  name: "Doña Angélica",
  jobTitle: "Master Artisan",
  url: absolute("/artisan"),
  image: absolute("/angelica-portrait.jpg"),
  homeLocation: { "@type": "City", name: "Cali", containedInPlace: { "@type": "Country", name: "Colombia" } },
  worksFor: { "@id": BRAND_ID },
});

const breadcrumbs = (name: string, path: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Nativa", item: absolute("/") },
    { "@type": "ListItem", position: 2, name, item: absolute(path) },
  ],
});

export const homeData = (questions: readonly { question: string; answer: string }[]) =>
  graph(
    brand(),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Nativa",
      alternateName: ["Nativa Handbags", "Naitive"],
      url: absolute("/"),
      inLanguage: "en",
      publisher: { "@id": BRAND_ID },
    },
    {
      "@type": "ItemList",
      itemListElement: bags.map((bag, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: bag.name,
        url: absolute(`/bags/${bag.slug}`),
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: questions.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  );

/** No price, stock or rating: the site shows none (ADR-0002, ADR-0003), and markup must match the page. */
export const bagData = (bag: Bag) =>
  graph(
    {
      "@type": "Product",
      "@id": `${SITE_URL}/bags/${bag.slug}#product`,
      name: `${bag.name}, ${bag.kind}`,
      description: bag.seo.description,
      url: absolute(`/bags/${bag.slug}`),
      image: [bag.image, ...bag.gallery].map(({ src }) => absolute(src)),
      color: bag.color,
      material: bag.materials.map(({ name }) => name).join(", "),
      category: "Handbags",
      brand: { "@type": "Brand", name: "Nativa" },
      manufacturer: brand(),
      countryOfOrigin: { "@type": "Country", name: "Colombia" },
      sameAs: bag.etsyUrl,
      ...(bag.size && {
        additionalProperty: bag.size.map(({ label, value }) => ({ "@type": "PropertyValue", name: label, value })),
      }),
    },
    breadcrumbs(bag.name, `/bags/${bag.slug}`),
  );

export const artisanData = () =>
  graph(
    { "@type": "ProfilePage", url: absolute("/artisan"), mainEntity: { "@id": ARTISAN_ID } },
    artisan(),
    brand(),
    breadcrumbs("Doña Angélica", "/artisan"),
  );
