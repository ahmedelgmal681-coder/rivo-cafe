import { BagProvider } from "@/components/site/bag-provider";
import { BagDrawer, SearchDialog, SiteNav } from "@/components/site/chrome";
import { Branches } from "@/components/site/branches";
import { BrewBar } from "@/components/site/brew-bar";
import { Footer } from "@/components/site/footer";
import { HeroMount } from "@/components/site/hero-mount";
import { Lookbook } from "@/components/site/lookbook";
import { Manifesto } from "@/components/site/manifesto";
import { Marquee } from "@/components/site/marquee";
import { MenuSection } from "@/components/site/menu-section";
import { Statement } from "@/components/site/statement";

export default function Home() {
  return (
    <BagProvider>
      <SiteNav />
      <main>
        <HeroMount />
        <Marquee />
        <Manifesto />
        <MenuSection />
        <BrewBar />
        <Statement />
        <Lookbook />
        <Branches />
      </main>
      <Footer />
      <BagDrawer />
      <SearchDialog />
    </BagProvider>
  );
}
