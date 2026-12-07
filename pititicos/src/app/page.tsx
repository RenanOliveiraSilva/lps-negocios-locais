import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Categories } from "@/components/Categories";
import { Highlights } from "@/components/Highlights";
import { Team } from "@/components/Team";
import { Testimonials } from "@/components/Testimonials";
import { StoreLocation } from "@/components/StoreLocation";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { isChristmasTheme } from "@/lib/seasonal-theme";
import { SnowfallOverlay } from "@/components/seasonal/SnowfallOverlay";
import { SantaWishLetter } from "@/components/seasonal/SantaWishLetter";

export default function Home() {
  const isChristmas = isChristmasTheme();

  return (
    <>
      {isChristmas && <SnowfallOverlay />}
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Categories />
        <Highlights />
        {isChristmas && <SantaWishLetter />}
        <Team />
        <Testimonials />
        <StoreLocation />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
