"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products & Services" },
  { href: "/reports", label: "Daily Farm Reports" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-primary">Tcode Farms</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-primary transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200">
              <a
                href="tel:+2349158445714"
                className="flex items-center gap-1 text-sm text-gray-700 hover:text-primary"
              >
                <Phone className="h-4 w-4" />
                <span className="hidden lg:inline">+234 915 844 5714</span>
              </a>
              <a
                href="tel:+2348067240887"
                className="flex items-center gap-1 text-sm text-gray-700 hover:text-primary"
              >
                <Phone className="h-4 w-4" />
                <span className="hidden lg:inline">+234 806 724 0887</span>
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 transition-all duration-300 ease-in-out">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-2 px-2 text-gray-700 hover:text-primary hover:bg-gray-50 transition-colors rounded-md"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-gray-200 space-y-2 px-2">
              <a
                href="tel:+2349158445714"
                className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary transition-colors py-2"
              >
                <Phone className="h-4 w-4" />
                +234 915 844 5714
              </a>
              <a
                href="tel:+2348067240887"
                className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary transition-colors py-2"
              >
                <Phone className="h-4 w-4" />
                +234 806 724 0887
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

