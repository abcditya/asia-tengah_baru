import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import StatisticsSection from "@/components/StatisticsSection";
import TimelineSection from "@/components/TimelineSection";
import CountrySlider from "@/components/CountrySlider";
import ScholarCarousel from "@/components/ScholarCarousel";
import CulturalInfluence from "@/components/CulturalInfluence";
import ConclusionSection from "@/components/ConclusionSection";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <StatisticsSection />
      <TimelineSection />
      <CountrySlider />
      <ScholarCarousel />
      <CulturalInfluence />
      <ConclusionSection />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
