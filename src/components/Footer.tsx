import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1F2937] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#DC2626] flex items-center justify-center">
                <span className="text-white text-xl font-bold font-serif">桜</span>
              </div>
              <div>
                <h3 className="text-xl font-bold font-serif">Sakura Sushi</h3>
                <p className="text-xs text-[#FFB7C5]">Otentik Jepang, Cita Rasa Istimewa</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pengalaman kuliner Jepang autentik dengan bahan-bahan segar import langsung dari Tsukiji Market, Tokyo.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 font-serif">Menu Kami</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/menu" className="text-gray-400 hover:text-[#DC2626] transition-colors text-sm">
                  Sushi & Sashimi
                </Link>
              </li>
              <li>
                <Link href="/omakase" className="text-gray-400 hover:text-[#DC2626] transition-colors text-sm">
                  Omakase Experience
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-gray-400 hover:text-[#DC2626] transition-colors text-sm">
                  Ramen & Udon
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-gray-400 hover:text-[#DC2626] transition-colors text-sm">
                  Sake & Beverages
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 font-serif">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  Jl. Sudirman No. 123<br />
                  Jakarta Selatan, 12190
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#DC2626] flex-shrink-0" />
                <a href="tel:+622112345678" className="text-gray-400 hover:text-white transition-colors text-sm">
                  (021) 1234-5678
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#DC2626] flex-shrink-0" />
                <a href="mailto:info@sakurasushi.id" className="text-gray-400 hover:text-white transition-colors text-sm">
                  info@sakurasushi.id
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-6 font-serif">Jam Operasional</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#DC2626] flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-white">Senin - Jumat</p>
                  <p className="text-gray-400">11:00 - 22:00</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#DC2626] flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-white">Sabtu - Minggu</p>
                  <p className="text-gray-400">10:00 - 23:00</p>
                </div>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#DC2626] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#DC2626] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              &copy; 2025 Sakura Sushi Restaurant. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm text-center md:text-right">
              Website ini dibuat dengan <span className="text-[#DC2626]">&hearts;</span> oleh{" "}
              <a
                href="https://creativism.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F59E0B] hover:text-[#DC2626] transition-colors"
              >
                Creativism Digital Marketing Agency
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
