import { Users, Clock } from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

export function NearbyBuses() {
  const buses = [
    {
      name: "Victor Classic",
      route: "Sadarghat - Gazipur",
      eta: "4m",
      crowd: "Green",
      ac: false,
    },
    {
      name: "Turag Transport",
      route: "Jatrabari - Tongi",
      eta: "12m",
      crowd: "Yellow",
      ac: false,
    },
    {
      name: "Green Line",
      route: "Farmgate - Banani",
      eta: "18m",
      crowd: "Red",
      ac: true,
    },
  ];

  return (
    <section className=" px-4 py-16 space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Nearby Buses</h2>
          <p className="text-sm text-muted-foreground">
            Updated live by active commuters
          </p>
        </div>
        <Button variant="link" className="text-primary font-bold">
          View All
        </Button>
      </div>

      <div className="grid gap-4">
        {buses.map((bus, idx) => (
          <Card
            key={idx}
            className="p-5 border-l-4 border-l-primary bg-card hover:bg-secondary/5 transition-colors shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-foreground">{bus.name}</span>
                  {bus.ac && (
                    <Badge className="bg-primary/10 text-primary border-none text-[10px]">
                      AC
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground font-medium">
                  {bus.route}
                </p>
              </div>

              <div className="text-right space-y-1.5">
                <div className="flex items-center justify-end text-primary font-black">
                  <Clock className="h-4 w-4 mr-1" /> {bus.eta}
                </div>
                <div className="flex items-center gap-1.5 justify-end">
                  <Users
                    className={`h-4 w-4 ${
                      bus.crowd === "Green"
                        ? "text-emerald-500"
                        : bus.crowd === "Yellow"
                          ? "text-accent"
                          : "text-destructive"
                    }`}
                  />
                  <span className="text-[10px] font-black text-muted-foreground uppercase">
                    {bus.crowd} CAPACITY
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
