import { QrCode, Wallet, Route, Info } from "lucide-react";

export function QuickActions() {
  const actions = [
    {
      icon: <QrCode />,
      label: "Check-in",
      sub: "SCAN QR",
      color: "bg-primary text-primary-foreground",
    },
    {
      icon: <Wallet />,
      label: "Top-up",
      sub: "ADD MONEY",
      color: "bg-accent text-accent-foreground",
    },
    {
      icon: <Route />,
      label: "Routes",
      sub: "FIND STOPS",
      color: "bg-secondary text-secondary-foreground border border-border",
    },
    {
      icon: <Info />,
      label: "Help",
      sub: "SUPPORT",
      color: "bg-muted text-muted-foreground",
    },
  ];

  return (
    <section className=" px-4 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {actions.map((action, i) => (
          <button
            key={i}
            className="flex flex-col items-center p-6 rounded-[2rem] border border-border bg-card hover:bg-secondary/10 transition-all shadow-sm hover:shadow-md group"
          >
            <div
              className={`p-5 rounded-2xl mb-4 transition-transform group-hover:scale-110 shadow-sm ${action.color}`}
            >
              {action.icon}
            </div>
            <p className="font-bold text-foreground">{action.label}</p>
            <p className="text-[10px] font-black text-muted-foreground tracking-widest mt-1 uppercase">
              {action.sub}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
