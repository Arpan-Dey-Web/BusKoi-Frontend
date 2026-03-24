import * as React from "react";
import Link from "next/link";
import {
  Bus,
  Menu,
  Wallet,
  User,
  MapPin,
  Bell,
  LogOut,
  Settings,
} from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
// import { Sheet, SheetTrigger, } from "../ui/sheet";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from  "../ui/sheet";
// import { Badge } from "../ui/dropdown-menu";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Bus className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight">
              Bus<span className="text-primary">Koi</span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link
            href="/live-map"
            className="transition-colors hover:text-primary"
          >
            Live Map
          </Link>
          <Link href="/routes" className="transition-colors hover:text-primary">
            Routes
          </Link>
          <Link
            href="/fare-calculator"
            className="transition-colors hover:text-primary"
          >
            Fare Chart
          </Link>
        </nav>

        {/* Action Icons & Profile */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Wallet Balance (Member Quick View) */}
          <div className="hidden sm:flex items-center bg-secondary px-3 py-1.5 rounded-full border border-border">
            <Wallet className="h-4 w-4 mr-2 text-primary" />
            <span className="text-xs font-bold">৳ 450.00</span>
          </div>

          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive border-2 border-background"></span>
          </Button>

          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full border"
              >
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" /> Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Wallet className="mr-2 h-4 w-4" /> Wallet History
              </DropdownMenuItem>
              <DropdownMenuItem>
                <MapPin className="mr-2 h-4 w-4" /> Saved Routes
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <LogOut className="mr-2 h-4 w-4" /> Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Menu (Sheet) */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle className="text-left">Menu</SheetTitle>
                </SheetHeader>
                <div className="grid gap-4 py-4">
                  <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                    <Wallet className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground leading-none">
                        Balance
                      </p>
                      <p className="font-bold">৳ 450.00</p>
                    </div>
                  </div>
                  <Link href="/live-map" className="text-lg font-medium">
                    Live Map
                  </Link>
                  <Link href="/routes" className="text-lg font-medium">
                    Routes
                  </Link>
                  <Link href="/history" className="text-lg font-medium">
                    Travel History
                  </Link>
                  <DropdownMenuSeparator />
                  <Button className="w-full justify-start" variant="outline">
                    <Settings className="mr-2 h-4 w-4" /> Settings
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
