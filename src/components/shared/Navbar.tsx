import { Bus, Wallet, Bell, User } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { ModeToggle } from "../ui/ModeToggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      {/* ADDED CONTAINER MX-AUTO */}
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-primary p-1.5 rounded-lg shadow-sm">
              <Bus className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">
              Bus<span className="text-primary">Koi</span>
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link
            href="/live-map"
            className="hover:text-primary transition-colors"
          >
            Live Map
          </Link>
          <Link href="/routes" className="hover:text-primary transition-colors">
            Routes
          </Link>
          <Link href="/fare" className="hover:text-primary transition-colors">
            Fare Chart
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center bg-secondary/50 px-3 py-1.5 rounded-full border border-border">
            <Wallet className="h-4 w-4 mr-2 text-primary" />
            <span className="text-xs font-bold text-foreground">৳ 450.00</span>
          </div>
          <ModeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="relative text-muted-foreground"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive border-2 border-background"></span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full border border-border bg-card"
          >
            <User className="h-5 w-5 text-foreground" />
          </Button>
        </div>
      </div>
    </header>
  );
}
