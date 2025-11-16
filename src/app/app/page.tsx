import MobileAppShowcase from "../_components/MobileAppShowcase";
import { Footer } from "../_components/Footer";

export default function AppPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-yellow-50 text-zinc-900">
      <div className="pt-32 pb-12">
        <MobileAppShowcase />
      </div>
      <Footer />
    </div>
  );
}

