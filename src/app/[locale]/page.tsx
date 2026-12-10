import { setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import MottoStrip from "@/components/sections/MottoStrip";
import RetreatsFeature from "@/components/sections/RetreatsFeature";
import BreathworkStrip from "@/components/sections/BreathworkStrip";
import MarketStrip from "@/components/sections/MarketStrip";
import { NightsStrip } from "@/components/sections/HomeShop";
import SpaceSection from "@/components/sections/SpaceSection";
import PillarsSection from "@/components/sections/PillarsSection";
import OurStoryIntro from "@/components/sections/OurStoryIntro";
import { SeasonalNotices } from "@/components/notices/Notices";
import FinalCta from "@/components/sections/FinalCta";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <SeasonalNotices />
        <MottoStrip />
        <RetreatsFeature />
        <BreathworkStrip />
        <SpaceSection />
        <MarketStrip />
        <NightsStrip />
        <PillarsSection />
        <OurStoryIntro />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
