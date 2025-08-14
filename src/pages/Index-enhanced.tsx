import { Navbar } from "@/components/ui/navbar-enhanced";
import { HeroSection } from "@/components/ui/hero-section";
import { FeatureCarousel } from "@/components/ui/feature-carousel";
import { MedicalBackground } from "@/components/three/MedicalBackground";

const Index = () => {
  return (
    <div className="min-h-screen">
      <MedicalBackground />
      <Navbar />
      <main>
        <HeroSection />
        <FeatureCarousel />
      </main>
    </div>
  );
};

export default Index;
