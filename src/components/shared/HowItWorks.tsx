import { QrCode, MapPin, Wallet } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <QrCode className="h-10 w-10 text-primary" />,
      title: "Scan to Board",
      description:
        "Scan the conductor's QR code when you get on. No need to ask for the fare immediately.",
    },
    {
      icon: <MapPin className="h-10 w-10 text-primary" />,
      title: "Track Your Trip",
      description:
        "Watch your journey live on the map. See exactly where you are and your current fare.",
    },
    {
      icon: <Wallet className="h-10 w-10 text-primary" />,
      title: "Automatic Payment",
      description:
        "Scan again when getting off. The exact distance-based fare is deducted from your wallet.",
    },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="container px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Goodbye Khuchra Problems
          </h2>
          <p className="text-muted-foreground">
            The smartest way to commute in Dhaka. Simple, transparent, and
            cashless.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative p-6 bg-white rounded-2xl shadow-sm border hover:shadow-md transition-shadow"
            >
              <div className="mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
              {index < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-slate-300" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
