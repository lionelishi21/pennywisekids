import HeroSlider from "./_components/HeroSlider";
import FeaturesSection from "./_components/Features";
import KidsGameSection from "./_components/KidsGameSection";
import WaitlistCTA from "./_components/WaitlistCTA";
import { Footer } from "./_components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-yellow-50 text-zinc-900">
      <HeroSlider />
      <FeaturesSection />
      <KidsGameSection />
      <WaitlistCTA />
      <Footer />
    </div>
  );
}
