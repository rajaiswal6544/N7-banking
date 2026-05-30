import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { CoreBankingSection } from "@/components/CoreBankingSection";
import { CoreFeaturesSection } from "@/components/CoreFeaturesSection";
import { DigitalBankingSection } from "@/components/DigitalBankingSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { InsightsSection } from "@/components/InsightsSection";
import { PaperlessCtaSection } from "@/components/PaperlessCtaSection";
import { SolutionsSection } from "@/components/SolutionsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <SolutionsSection />
      <CoreBankingSection />
      <CoreFeaturesSection />
      <PaperlessCtaSection />
      <DigitalBankingSection />
      <InsightsSection />
      <CaseStudiesSection />
      <FinalCtaSection />
      <FooterSection />
    </>
  );
}
