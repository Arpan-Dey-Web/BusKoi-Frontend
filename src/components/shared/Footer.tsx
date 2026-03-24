import Link from "next/link";
import { Bus, Facebook, Twitter, Github } from "lucide-react";

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Github, href: "#" },
  ];

  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="w-11/12 mx-auto">
        <div className="px-4 py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-1 space-y-6">
              <Link href="/" className="flex items-center space-x-2">
                <div className="bg-primary p-2 rounded-xl shadow-sm">
                  <Bus className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="font-bold text-2xl tracking-tighter text-foreground">
                  Bus<span className="text-primary">Koi</span>
                </span>
              </Link>
              <p className="text-sm font-medium leading-relaxed max-w-xs text-muted-foreground">
                Modernizing Dhaka public transport with real-time tracking and
                digital payments. Join the smart commute revolution.
              </p>
            </div>

            {/* Platform Column */}
            <div className="space-y-4">
              <h4 className="font-black text-foreground uppercase tracking-widest text-xs">
                Platform
              </h4>
              <ul className="space-y-3 text-sm font-medium">
                <li>
                  <Link
                    href="/live-map"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Live Bus Map
                  </Link>
                </li>
                <li>
                  <Link
                    href="/routes"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Route Library
                  </Link>
                </li>
                <li>
                  <Link
                    href="/fare"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Fare Matrix
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support Column */}
            <div className="space-y-4">
              <h4 className="font-black text-foreground uppercase tracking-widest text-xs">
                Support
              </h4>
              <ul className="space-y-3 text-sm font-medium">
                <li>
                  <Link
                    href="/help"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link
                    href="/disputes"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Refund Requests
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social Column */}
            <div className="space-y-4">
              <h4 className="font-black text-foreground uppercase tracking-widest text-xs">
                Follow Us
              </h4>
              <div className="flex space-x-3">
                {socialLinks.map((social, i) => (
                  <Link
                    key={i}
                    href={social.href}
                    className="p-3 bg-secondary/50 text-foreground rounded-2xl hover:bg-primary hover:text-primary-foreground transition-all shadow-sm border border-border group"
                  >
                    <social.icon className="h-5 w-5 transition-transform group-hover:scale-110" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6 text-center">
            <p className="text-xs text-muted-foreground font-semibold">
              © {new Date().getFullYear()} BusKoi. Built with 💚 for Dhaka
              Commuters.
            </p>
            <div className="flex gap-8 text-[11px] font-black uppercase tracking-widest text-muted-foreground/60">
              <Link
                href="/privacy"
                className="hover:text-primary transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="hover:text-primary transition-colors"
              >
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
