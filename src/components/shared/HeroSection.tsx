import { MapPin, Search } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";

export function HeroSection() {
  return (
    <section className="relative w-full py-16 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-2 items-center">
        <div className="space-y-8">
          <Badge
            variant="outline"
            className="border-primary/30 text-primary bg-primary/5 px-4 py-1 rounded-full font-bold"
          >
            Live in Dhaka
          </Badge>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Real-time tracking. <br />
            <span className="text-primary italic">Cashless</span> commute.
          </h1>
          <p className="max-w-135 text-muted-foreground text-lg lg:text-xl font-medium leading-relaxed">
            Track buses live and pay fares with a simple QR scan. No more
            <span className="text-foreground font-bold"> Khuchra </span>{" "}
            arguments.
          </p>
          <div className="flex w-full max-w-md items-center space-x-2 bg-card p-2 rounded-2xl shadow-2xl border border-border focus-within:ring-2 ring-primary/20 transition-all">
            <Search className="ml-3 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Where are you going?"
              className="border-0 focus-visible:ring-0 text-base bg-transparent text-foreground"
            />
            <Button
              size="lg"
              className="rounded-xl bg-primary text-primary-foreground font-black px-8 hover:scale-105 transition-transform"
            >
              Find Bus
            </Button>
          </div>
        </div>

        <Card className="relative h-100 w-full overflow-hidden rounded-[3rem] border-8 border-card shadow-2xl bg-muted/30">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="bg-primary/20 p-4 rounded-full w-fit mx-auto animate-pulse">
                <MapPin className="h-10 w-10 text-primary" />
              </div>
              <p className="text-xs font-black text-primary tracking-[0.2em] uppercase">
                GPS Tracking Active
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
