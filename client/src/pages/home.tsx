import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import WebsitePreviewCarousel from "@/components/website-preview-carousel";
import ThreeStepsSection from "@/components/three-steps-section";
import HowItWorksSection from "@/components/how-it-works-section";
import FeaturesGrid from "@/components/features-grid";
import TestimonialsSection from "@/components/testimonials-section";
import PricingSection from "@/components/pricing-section";
import FAQSection from "@/components/faq-section";
import FinalCTASection from "@/components/final-cta-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <WebsitePreviewCarousel />
      <ThreeStepsSection />
      <HowItWorksSection />
      <FeaturesGrid />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
}
