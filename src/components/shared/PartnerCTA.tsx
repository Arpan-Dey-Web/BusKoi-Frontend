import { Bus, TrendingUp, ShieldCheck } from "lucide-react";
import { Button } from "../ui/button";

export function PartnerCTA() {
  return (
    <section className="py-20  px-4">
      <div className="bg-primary rounded-[3rem] p-10 md:p-20 text-primary-foreground text-center space-y-8 relative overflow-hidden shadow-2xl">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-black leading-tight">
            Partner with BusKoi
          </h2>
          <p className="text-primary-foreground/80 text-lg md:text-xl font-medium">
            Monitor revenue and track your fleet live. Join Dhaka first smart
            transit platform.
          </p>

          <div className="flex flex-wrap justify-center gap-6 py-4">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20">
              <ShieldCheck className="h-5 w-5" /> Verified Revenue
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20">
              <TrendingUp className="h-5 w-5" /> Live Fleet Tracking
            </div>
          </div>

          <Button
            size="lg"
            className="bg-accent text-accent-foreground font-black rounded-2xl hover:bg-accent/90 py-8 px-12 text-xl transition-transform hover:scale-105 shadow-xl"
          >
            Register Fleet
          </Button>
        </div>
      </div>
    </section>
  );
}
