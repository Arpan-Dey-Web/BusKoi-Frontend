import { QrCode, Wallet, Info, Route } from "lucide-react";

export function QuickActions() {
  const actions = [
    {
      icon: <QrCode className="h-6 w-6" />,
      label: "Check-in",
      sub: "Scan QR",
      color: "bg-primary text-primary-foreground",
    },
    {
      icon: <Wallet className="h-6 w-6" />,
      label: "Top-up",
      sub: "Add Money",
      color: "bg-orange-100 text-orange-600",
    },
    {
      icon: <Route className="h-6 w-6" />,
      label: "Routes",
      sub: "Find Stops",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: <Info className="h-6 w-6" />,
      label: "Reports",
      sub: "Traffic/Incidents",
      color: "bg-slate-100 text-slate-600",
    },
  ];

  return (
    <section className="container px-4 py-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((action, i) => (
          <button
            key={i}
            className="flex flex-col items-center justify-center p-6 rounded-2xl border bg-card hover:bg-accent transition-all text-center space-y-2 shadow-sm"
          >
            <div className={`p-3 rounded-full ${action.color}`}>
              {action.icon}
            </div>
            <div>
              <p className="font-bold text-sm">{action.label}</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                {action.sub}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
