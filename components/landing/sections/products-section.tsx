import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { products } from "@/components/landing/landing-data";

type ProductsSectionProps = {
  /** Direct Channel gate (ADR-0002) — read server-side, passed down. */
  shopEnabled: boolean;
};

export function ProductsSection({ shopEnabled }: ProductsSectionProps) {
  return (
    <section id="products" className="space-y-10">
      <SectionHeading
        label="Meet our products"
        title="Handcrafted by colombian artisans with a passion for quality and sustainability"
        description="Each bag is meticulously handwoven in Colombia using traditional techniques, creating a unique pattern with natural fique fiber and plant-based mustard dyes."
      />
      <div className="grid gap-8 md:grid-cols-2">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            showDetails={shopEnabled}
          />
        ))}
      </div>
      {/* Direct Channel CTA — only while the catalog routes are open
          (ADR-0002); the Catalog lives at /shop. */}
      {shopEnabled ? (
        <div className="flex justify-center pt-4">
          <Button asChild variant="primary">
            <Link href="/shop">Shop the full collection</Link>
          </Button>
        </div>
      ) : null}
    </section>
  );
}
