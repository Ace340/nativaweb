import { SiteNav } from "@/components/site/site-nav";
import { HomeHero } from "@/components/site/home-hero";
import { BagsSection } from "@/components/site/bags-section";
import { MakingSection } from "@/components/site/making-section";
import { ArtisanSection } from "@/components/site/artisan-section";
import { WornSection } from "@/components/site/worn-section";
import { QuestionsSection } from "@/components/site/questions-section";
import { ClosingSection } from "@/components/site/closing-section";
import { SectionLanding } from "@/components/site/section-landing";
import { SiteFooter } from "@/components/site/site-footer";
import { config } from "@/lib/config";
import { isShopEnabled } from "@/lib/flags";

export default function Home() {
  // Direct Channel gate (ADR-0002): read once here, server-side, and pass
  // the plain boolean down — no component reads env on the client.
  const shopEnabled = isShopEnabled();
  const { instagramUrl } = config.socialMedia;

  return (
    <div className="nv">
      <SiteNav shopEnabled={shopEnabled} logoDocks />
      <main>
        <HomeHero />
        <BagsSection shopEnabled={shopEnabled} />
        <MakingSection />
        <ArtisanSection />
        <WornSection />
        <QuestionsSection />
        <ClosingSection shopEnabled={shopEnabled} instagramUrl={instagramUrl} />
      </main>
      <SectionLanding />
      <SiteFooter shopEnabled={shopEnabled} instagramUrl={instagramUrl} />
    </div>
  );
}
