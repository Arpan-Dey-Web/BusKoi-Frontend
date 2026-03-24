import { HeroSection } from "@/src/components/shared/HeroSection";
import { HowItWorks } from "@/src/components/shared/HowItWorks";
import { NearbyBuses } from "@/src/components/shared/NearbyBuses";
import { PartnerCTA } from "@/src/components/shared/PartnerCTA";
import { QuickActions } from "@/src/components/shared/QuickActions";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <HeroSection />
      <QuickActions />
      <HowItWorks />
      <NearbyBuses />
      <PartnerCTA />
    </>
  );
}
