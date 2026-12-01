import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import { TrainersDirectory } from "@/components/sections/TrainersDirectory";

export default function TrainersPage() {
  return (
    <div className="min-h-screen bg-white text-[#071D3A] overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <TrainersDirectory />
      <Footer />
    </div>
  );
}

