import Link from "next/link";
import { Bus, Facebook, Twitter, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="container px-4 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center space-x-2 text-white">
              <Bus className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl tracking-tight">BusKoi</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Modernizing Dhaka public transport with real-time tracking and
              digital payments.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/live-map"
                  className="hover:text-primary transition-colors"
                >
                  Live Bus Map
                </Link>
              </li>
              <li>
                <Link
                  href="/routes"
                  className="hover:text-primary transition-colors"
                >
                  Route Library
                </Link>
              </li>
              <li>
                <Link
                  href="/fare"
                  className="hover:text-primary transition-colors"
                >
                  Fare Matrix
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/help"
                  className="hover:text-primary transition-colors"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/disputes"
                  className="hover:text-primary transition-colors"
                >
                  Refund Requests
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-primary transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="p-2 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-all"
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="p-2 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-all"
              >
                <Twitter className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="p-2 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-all"
              >
                <Github className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          <p>
            © {new Date().getFullYear()} BusKoi. Built with 💚 for Dhaka
            Commuters.
          </p>
        </div>
      </div>
    </footer>
  );
}
