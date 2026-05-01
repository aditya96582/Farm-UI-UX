import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesGrid from "@/components/ServicesGrid";
import AICamera from "@/components/AICamera";
import EquipmentMarketplace from "@/components/EquipmentMarketplace";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ServicesGrid />
      <AICamera />
      <StatsSection />
      <EquipmentMarketplace />
      <Footer />
    </div>
  );
};

export default Index;
