import { SiteHeader } from "@/components/site-header";
import {
  AboutSection,
  CarShowcaseSection,
  ContactSection,
  HeroSection,
  TestimonialSection,
} from "@/components/home-sections";

export default function Home() {
  return (
    <div className="pb-8">
      <SiteHeader />
      <HeroSection />
      <CarShowcaseSection />
      <AboutSection />
      <TestimonialSection />
      <ContactSection />
    </div>
  );
}
