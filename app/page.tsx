import type { Metadata } from "next";
import { SiteNav } from "@/components/site/site-nav";
import { HomeHero } from "@/components/site/home-hero";
import { BagsSection } from "@/components/site/bags-section";
import { MakingSection } from "@/components/site/making-section";
import { ArtisanSection } from "@/components/site/artisan-section";
import { WornSection } from "@/components/site/worn-section";
import { questions, QuestionsSection } from "@/components/site/questions-section";
import { ClosingSection } from "@/components/site/closing-section";
import { SectionLanding } from "@/components/site/section-landing";
import { SiteFooter } from "@/components/site/site-footer";
import { StructuredData } from "@/components/site/structured-data";
import { config } from "@/lib/config";
import { isShopEnabled } from "@/lib/flags";
import { homeData, pageMetadata } from "@/lib/seo";

const title = "Nativa Handbags | Handmade in Colombia";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/",
    title,
    description:
      "Handbags made by hand in Colombia from natural fique and iraca palm, colored with plant dyes and finished with tagua beads. Ships from Canada.",
    share: { file: "home.jpg", alt: "Nativa: handbags made by hand in Colombia, with Frida and Ambar" },
  }),
  title: { absolute: title },
};

export default function Home() {
  // Direct Channel gate (ADR-0002): read once here, server-side, and pass
  // the plain boolean down — no component reads env on the client.
  const shopEnabled = isShopEnabled();
  const { instagramUrl } = config.socialMedia;

  return (
    <div className="nv">
      <StructuredData data={homeData(questions)} />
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
