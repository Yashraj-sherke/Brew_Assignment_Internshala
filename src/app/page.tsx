import { HeroSearch } from "@/components/hero-search";
import { FeaturesSection } from "@/components/features-section";
import { CtaSection } from "@/components/cta-section";

/**
 * Homepage – Hero search + Feature cards + CTA
 */
export default function HomePage() {
  return (
    <>
      <HeroSearch />
      <FeaturesSection />
      <CtaSection />
    </>
  );
}
