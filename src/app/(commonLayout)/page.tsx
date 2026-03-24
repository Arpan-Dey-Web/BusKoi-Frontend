import { HeroSection } from "@/src/components/shared/HeroSection";
import { HowItWorks } from "@/src/components/shared/HowItWorks";
import { NearbyBuses } from "@/src/components/shared/NearbyBuses";
import { PartnerCTA } from "@/src/components/shared/PartnerCTA";
import { QuickActions } from "@/src/components/shared/QuickActions";

export default function Home() {
  return (
    <>
      <section className="bg-linear-to-b from-secondary/30 to-background ">
        <div className="w-11/12 mx-auto">
          <HeroSection />
        </div>
      </section>

      <div className="w-11/12 mx-auto">
        <QuickActions />
      </div>

      <section className="bg-secondary/20">
        <div className="w-11/12 mx-auto">
          <HowItWorks />
        </div>
      </section>

      <div className="w-11/12 mx-auto">
        <NearbyBuses />
      </div>

      <div className="w-11/12 mx-auto">
        <PartnerCTA />
      </div>
    </>
  );
}
