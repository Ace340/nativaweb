import { HomeHero } from "@/components/site/home-hero";
import { SiteNav } from "@/components/site/site-nav";
import { ProductsSection } from "@/components/landing/sections/products-section";
import { BentoGallerySection } from "@/components/landing/sections/bento-gallery-section";
import { BenefitsSection } from "@/components/landing/sections/benefits-section";
import { SocialMediaSection } from "@/components/landing/sections/social-media-section";
import { FAQSection } from "@/components/landing/sections/faq-section";
import { ArtisanSection } from "@/components/landing/sections/artisan-section";
import { FooterSection } from "@/components/landing/sections/footer-section";
import { CTASection } from "@/components/landing/sections/cta-section";
import { isShopEnabled } from "@/lib/flags";

export default function Home() {
  // Direct Channel gate (ADR-0002): read once here, server-side, and pass
  // the plain boolean down — no component reads env on the client.
  const shopEnabled = isShopEnabled();

  return (
    <>
    <div className="nv">
      <SiteNav shopEnabled={shopEnabled} logoDocks />
      <HomeHero />
    </div>
    {/* Sections below still wear the previous design; they are replaced next. */}
    <div className="relative overflow-hidden bg-[var(--page-bg)] text-[var(--text-primary)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(216,187,124,0.28),transparent_45%)]" />
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 py-10 pb-20 lg:px-8">
        <ProductsSection shopEnabled={shopEnabled} />
        <BentoGallerySection />
        <BenefitsSection />
        <SocialMediaSection />
        <FAQSection />
        <ArtisanSection />
      </main>

      <CTASection />
      <FooterSection shopEnabled={shopEnabled} />
    </div>
    </>
  );
}
