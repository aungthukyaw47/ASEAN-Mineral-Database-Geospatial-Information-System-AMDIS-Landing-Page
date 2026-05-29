import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { AseanMap } from "@/components/sections/AseanMap";
import { CTA } from "@/components/sections/CTA";
import { Governance } from "@/components/sections/Governance";
import { Hero } from "@/components/sections/Hero";
import { Investment } from "@/components/sections/Investment";
import { KeyFeatures } from "@/components/sections/KeyFeatures";
import { MemberCountries } from "@/components/sections/MemberCountries";
import { Statistics } from "@/components/sections/Statistics";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <AseanMap />
        <MemberCountries />
        <KeyFeatures />
        <Statistics />
        <Governance />
        <Investment />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
