import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Tcode Farms</h3>
            <p className="text-white/90 mb-4">
              From Hatch to Harvest – We Deliver Excellence
            </p>
            <p className="text-sm text-white/80">
              One of the largest layer farms in Lagos State
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-white/90 hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/90 hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-white/90 hover:text-gold transition-colors">
                  Products & Services
                </Link>
              </li>
              <li>
                <Link href="/reports" className="text-white/90 hover:text-gold transition-colors">
                  Daily Farm Reports
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/90 hover:text-gold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Information</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span className="text-white/90">
                  Oriokuta, Imota, Lagos State, Nigeria
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a
                  href="tel:+2349158445714"
                  className="text-white/90 hover:text-gold transition-colors"
                >
                  +234 915 844 5714
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a
                  href="tel:+2348067240887"
                  className="text-white/90 hover:text-gold transition-colors"
                >
                  +234 806 724 0887
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a
                  href="mailto:tcodefarminc@gmail.com"
                  className="text-white/90 hover:text-gold transition-colors"
                >
                  tcodefarminc@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-white/80">
            © 2025 Tcode Farms. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            {/* Social media placeholders */}
            <a
              href="#"
              className="text-white/80 hover:text-gold transition-colors"
              aria-label="Facebook"
            >
              <span className="text-sm">Facebook</span>
            </a>
            <a
              href="#"
              className="text-white/80 hover:text-gold transition-colors"
              aria-label="Instagram"
            >
              <span className="text-sm">Instagram</span>
            </a>
            <a
              href="#"
              className="text-white/80 hover:text-gold transition-colors"
              aria-label="Twitter"
            >
              <span className="text-sm">Twitter</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

