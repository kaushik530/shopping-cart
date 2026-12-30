import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import BenefitCard from "../components/BenefitCard";
import HeroSection from "../components/HeroSection";

function HomePage() {
  return (
    <div>
      <HeroSection />

      <section className="benefits">
        <BenefitCard
          icon={Truck}
          benefitText="Fast Delivery"
          description="Get your orders quickly"
        />
        <BenefitCard
          icon={ShieldCheck}
          benefitText="Quality Products"
          description="Top-rated and trusted"
        />
        <BenefitCard
          icon={RotateCcw}
          benefitText="Easy Returns"
          description="Hassle-free policy"
        />
      </section>
    </div>
  );
}

export default HomePage;
