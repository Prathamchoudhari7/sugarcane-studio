import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import WelcomeSection from "@/components/WelcomeSection";
import ServicesSection from "@/components/ServicesSection";
import BottomNav from "@/components/BottomNav";
import MovingStrip from "@/components/MovingStrip";
import PhilosophySection from "@/components/PhilosophySection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <main className="bg-black text-white">

      <Navbar />

      <HeroSlider />

      <WelcomeSection />
      
      <MovingStrip />

      <ServicesSection />

      <PhilosophySection />
      
      <FooterSection />

      <BottomNav />

    </main>
  );
}