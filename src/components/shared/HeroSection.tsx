import { Search, MapPin, Navigation } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

export function HeroSection() {
  return (
    <section className="relative w-full py-12 lg:py-20 overflow-hidden bg-slate-50">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl/none">
              Find your bus in <span className="text-primary">Real-Time.</span>
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              No more waiting blindly at the stoppage. Track buses, check seat
              availability, and pay fares via QR.
            </p>

            <div className="flex w-full max-w-sm items-center space-x-2 bg-white p-2 rounded-xl shadow-lg border">
              <Search className="ml-2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Where are you going?"
                className="border-0 focus-visible:ring-0 text-base"
              />
              <Button size="sm" className="rounded-lg">
                Search
              </Button>
            </div>
          </div>

          {/* Mini-Map Preview Card */}
          <Card className="relative h-[350px] w-full overflow-hidden rounded-2xl border-4 border-white shadow-2xl">
            <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center">
              {/* Replace this div with your <MapContainer /> later */}
              <div className="text-center space-y-2">
                <MapPin className="h-10 w-10 text-primary mx-auto animate-bounce" />
                <p className="text-sm font-medium text-slate-500">
                  Loading Live Map...
                </p>
              </div>
            </div>
            {/* Floating Overlay for Map */}
            <div className="absolute top-4 left-4 z-10">
              <Badge className="bg-white/90 text-black hover:bg-white/90 backdrop-blur-sm px-3 py-1 border-none shadow-sm">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                12 Buses Active
              </Badge>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
