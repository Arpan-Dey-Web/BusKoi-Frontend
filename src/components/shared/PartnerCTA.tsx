import { Bus, TrendingUp, ShieldCheck } from "lucide-react";
import { Button } from "../ui/button";

export function PartnerCTA() {
  return (
    <section className="py-16">
      <div className="container px-4">
        <div className="bg-primary rounded-3xl p-8 md:p-12 overflow-hidden relative">
          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6 text-primary-foreground">
              <h2 className="text-3xl font-bold sm:text-4xl">
                Own a Bus Fleet?
              </h2>
              <p className="text-primary-foreground/80 text-lg">
                Stop worrying about ticket theft or location tracking. Monitor
                your entire fleet’s earnings and live positions in one
                dashboard.
              </p>
              <div className="space-y-4">
                {[
                  {
                    icon: <TrendingUp className="h-5 w-5" />,
                    text: "Real-time revenue analytics",
                  },
                  {
                    icon: <ShieldCheck className="h-5 w-5" />,
                    text: "Verified digital payments via Stripe",
                  },
                  {
                    icon: <Bus className="h-5 w-5" />,
                    text: "Reduce waiting time at stoppages",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-white/20 p-1 rounded-full">
                      {item.icon}
                    </div>
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" variant="secondary" className="font-bold">
                Register as Conductor/Owner
              </Button>
            </div>
            <div className="hidden lg:block relative">
              {/* Decorative Element representing a dashboard */}
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 rotate-3 shadow-2xl">
                <div className="h-4 w-32 bg-white/20 rounded mb-4" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-20 bg-white/20 rounded-lg" />
                  <div className="h-20 bg-white/20 rounded-lg" />
                </div>
                <div className="mt-4 h-32 bg-white/20 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
