import { setRequestLocale } from "next-intl/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import {
  BreathworkHero,
  BreathworkIntro,
  BreathworkNervousSystem,
  BreathworkWays,
  BreathworkPrices,
  BreathworkGift,
  BreathworkClosing,
} from "@/components/breathwork/Breathwork";

export default async function BreathworkPage({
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
        <BreathworkHero />
        <BreathworkIntro />
        <BreathworkNervousSystem />
        <BreathworkWays />
        <BreathworkPrices />
        <BreathworkGift />
        <BreathworkClosing />
      </main>
      <Footer />
    </>
  );
}
