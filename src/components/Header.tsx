"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Beranda", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Omakase", href: "/omakase" },
  { name: "Tentang", href: "/tentang" },
  { name: "Galeri", href: "/galeri" },
  { name: "Reservasi", href: "/reservasi" },
  { name: "Kontak", href: "/kontak" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FFFBF0]/95 backdrop-blur-sm border-b border-[#DC2626]/10">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#DC2626] flex items-center justify-center">
              <span className="text-white text-xl font-bold font-serif">桜</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#1F2937] font-serif">Sakura Sushi</h1>
              <p className="text-xs text-[#DC2626]">Otentik Jepang</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[#1F2937] hover:text-[#DC2626] transition-colors text-sm font-medium"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+622112345678"
              className="flex items-center gap-2 text-[#1F2937] hover:text-[#DC2626] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">(021) 1234-5678</span>
            </a>
            <Link
              href="/reservasi"
              className="bg-[#DC2626] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#b91c1c] transition-colors"
            >
              Reservasi
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden p-2 text-[#1F2937]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-2 text-[#1F2937] hover:bg-[#DC2626]/10 rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 px-4">
                  <Link
                    href="/reservasi"
                    className="block w-full bg-[#DC2626] text-white px-6 py-3 rounded-full text-center font-medium hover:bg-[#b91c1c] transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Reservasi Sekarang
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
