import { Users, Clock, Wind } from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

export function NearbyBuses() {
  const buses = [
    {
      name: "Victor Classic",
      route: "Sadarghat - Gazipur",
      eta: "4 min",
      crowd: "Green",
      ac: false,
    },
    {
      name: "Turag Transport",
      route: "Jatrabari - Tongi",
      eta: "12 min",
      crowd: "Yellow",
      ac: false,
    },
    {
      name: "Green Line",
      route: "Farmgate - Banani",
      eta: "18 min",
      crowd: "Red",
      ac: true,
    },
  ];

  return (
    <section className="container px-4 py-8 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold tracking-tight">Nearby Buses</h2>
        <Button variant="link" className="text-primary">
          View All
        </Button>
      </div>

      <div className="space-y-3">
        {buses.map((bus, idx) => (
          <Card
            key={idx}
            className="overflow-hidden border-l-4 border-l-primary"
          >
            <div className="p-4 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold">{bus.name}</span>
                  {bus.ac && (
                    <Badge variant="outline" className="text-[10px] h-4">
                      AC
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{bus.route}</p>
              </div>

              <div className="text-right space-y-2">
                <div className="flex items-center justify-end text-primary font-bold">
                  <Clock className="h-3 w-3 mr-1" />
                  <span>{bus.eta}</span>
                </div>
                {/* Crowd Density Indicator */}
                <div className="flex items-center gap-1 justify-end">
                  <Users
                    className={`h-4 w-4 ${
                      bus.crowd === "Green"
                        ? "text-green-500"
                        : bus.crowd === "Yellow"
                          ? "text-yellow-500"
                          : "text-red-500"
                    }`}
                  />
                  <span className="text-[10px] font-medium uppercase">
                    {bus.crowd} Status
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
