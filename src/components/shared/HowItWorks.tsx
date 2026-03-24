import { LogOut, QrCode, Smartphone } from "lucide-react";
import { Card } from "../ui/card";

export function HowItWorks() {
  const steps = [
    {
      icon: <QrCode className="h-10 w-10" />,
      t: "Scan to Board",
      d: "Scan the conductor's QR code at the bus entrance.",
    },
    {
      icon: <Smartphone className="h-10 w-10" />,
      t: "Live Tracking",
      d: "Watch your fare and journey progress in real-time.",
    },
    {
      icon: <LogOut className="h-10 w-10" />,
      t: "Scan to Alight",
      d: "Scan again when getting off. Fare is paid instantly.",
    },
  ];

  return (
    <section className="py-24">
      <h2 className="text-4xl font-extrabold text-center mb-16 text-foreground tracking-tight">
        3 Steps to a Smarter Ride
      </h2>
      <div className="grid md:grid-cols-3 gap-10">
        {steps.map((s, i) => (
          <Card
            key={i}
            className="p-10 text-center space-y-6 bg-card border-border shadow-sm rounded-[2.5rem] hover:shadow-xl transition-shadow"
          >
            <div className="mx-auto w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-2">
              {s.icon}
            </div>
            <h3 className="text-2xl font-bold text-foreground">{s.t}</h3>
            <p className="text-muted-foreground leading-relaxed font-medium">
              {s.d}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
