"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, Star, ArrowRight } from "lucide-react";

const packages = [
  {
    name: "Omakase 8 Course",
    price: "Rp 650.000",
    priceNote: "per person",
    description: "Perfect introduction to omakase experience",
    highlight: false,
    features: [
      "Welcome drink (Ocha atau Sake)",
      "Appetizer pilihan chef",
      "4 jenis sushi premium",
      "2 jenis sashimi",
      "Soup miso",
      "Dessert",
      "Durasi: ~60 menit",
    ],
  },
  {
    name: "Omakase 12 Course",
    price: "Rp 950.000",
    priceNote: "per person",
    description: "Our most popular omakase experience",
    highlight: true,
    features: [
      "Premium sake pairing",
      "2 Appetizer pilihan chef",
      "6 jenis sushi premium",
      "3 jenis sashimi",
      "Hot dish (Wagyu atau seafood)",
      "Soup miso spesial",
      "2 Dessert",
      "Durasi: ~90 menit",
    ],
  },
  {
    name: "Premium 15 Course",
    price: "Rp 1.500.000",
    priceNote: "per person",
    description: "Ultimate omakase for true connoisseurs",
    highlight: false,
    features: [
      "Premium sake flight (3 jenis)",
      "3 Appetizer eksklusif",
      "8 jenis sushi ultra-premium",
      "4 jenis sashimi pilihan",
      "A5 Wagyu tataki",
      "Seasonal hot dish",
      "Soup spesial",
      "3 Dessert artisan",
      "Durasi: ~120 menit",
    ],
  },
];

const courses = [
  { name: "Sakizuke", desc: "Appetizer pembuka", icon: "🥢" },
  { name: "Otsukuri", desc: "Sashimi segar pilihan", icon: "🐟" },
  { name: "Nigiri Sushi", desc: "Sushi genggam premium", icon: "🍣" },
  { name: "Yakimono", desc: "Hidangan panggang", icon: "🔥" },
  { name: "Shiizakana", desc: "Hidangan utama", icon: "🍖" },
  { name: "Shokuji", desc: "Nasi dan soup", icon: "🍚" },
  { name: "Mizumono", desc: "Dessert penutup", icon: "🍡" },
];

export default function OmakasePage() {
  return (
    <div className="min-h-screen bg-[#FFFBF0]">
      {/* Hero */}
      <section className="py-20 bg-[#1F2937] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 text-9xl font-serif">お</div>
          <div className="absolute bottom-10 left-10 text-9xl font-serif">任</div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] font-serif">せ</div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-[#F59E0B]">お任せ</span>
            <h1 className="text-4xl md:text-6xl font-bold mt-2 font-serif">Omakase Experience</h1>
            <p className="text-white/70 mt-6 text-lg leading-relaxed">
              &ldquo;Omakase&rdquo; berarti &ldquo;Saya serahkan pada Anda&rdquo;. Percayakan selera Anda pada
              Chef Tanaka yang akan menyajikan hidangan terbaik berdasarkan bahan premium hari ini.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What is Omakase */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#DC2626] font-medium">Pengalaman Unik</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif mb-6">
                Apa itu Omakase?
              </h2>
              <p className="text-[#1F2937]/70 leading-relaxed mb-6">
                Omakase adalah tradisi kuliner Jepang di mana tamu menyerahkan pilihan menu
                sepenuhnya kepada chef. Chef akan menyajikan hidangan terbaik berdasarkan
                bahan paling segar yang tersedia hari itu.
              </p>
              <p className="text-[#1F2937]/70 leading-relaxed mb-6">
                Di Sakura Sushi, Chef Tanaka akan memandu Anda melalui perjalanan kuliner
                yang tak terlupakan, menjelaskan setiap hidangan dan teknik persiapannya.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#DC2626]/10 flex items-center justify-center">
                  <span className="text-3xl">👨‍🍳</span>
                </div>
                <div>
                  <p className="font-semibold text-[#1F2937]">Chef Tanaka Hiroshi</p>
                  <p className="text-[#1F2937]/60">25+ tahun pengalaman Edomae Sushi</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {courses.map((course, index) => (
                <div
                  key={index}
                  className={`bg-white p-4 rounded-xl border border-[#DC2626]/10 ${
                    index === 0 ? "col-span-2" : ""
                  }`}
                >
                  <span className="text-3xl">{course.icon}</span>
                  <h4 className="font-semibold text-[#1F2937] mt-2">{course.name}</h4>
                  <p className="text-sm text-[#1F2937]/60">{course.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">選択</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Pilih Paket Anda
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-2xl p-8 relative ${
                  pkg.highlight
                    ? "bg-[#1F2937] text-white"
                    : "bg-[#FFFBF0] border border-[#DC2626]/10"
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#F59E0B] text-[#1F2937] px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold font-serif mb-2">{pkg.name}</h3>
                <p className={pkg.highlight ? "text-white/70" : "text-[#1F2937]/60"}>
                  {pkg.description}
                </p>
                <div className="my-6">
                  <span className={`text-4xl font-bold ${pkg.highlight ? "text-[#F59E0B]" : "text-[#DC2626]"}`}>
                    {pkg.price}
                  </span>
                  <span className={pkg.highlight ? "text-white/60" : "text-[#1F2937]/60"}>
                    {" "}/{pkg.priceNote}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 ${pkg.highlight ? "text-[#F59E0B]" : "text-[#DC2626]"}`} />
                      <span className={pkg.highlight ? "text-white/80" : "text-[#1F2937]/80"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/reservasi"
                  className={`block w-full text-center py-3 rounded-full font-medium transition-all ${
                    pkg.highlight
                      ? "bg-[#DC2626] text-white hover:bg-[#b91c1c]"
                      : "bg-[#1F2937] text-white hover:bg-[#DC2626]"
                  }`}
                >
                  Reservasi Sekarang
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">体験</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Pengalaman Omakase
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#DC2626]/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🪑</span>
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-3">
                Sushi Counter Seat
              </h3>
              <p className="text-[#1F2937]/70">
                Duduk langsung di depan chef dan saksikan keahlian Itamae dalam menyiapkan hidangan Anda
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#DC2626]/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🐟</span>
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-3">
                Bahan Premium
              </h3>
              <p className="text-[#1F2937]/70">
                Ikan segar import dari Tsukiji Market, Tokyo. Dikirim langsung via udara 3x seminggu
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#DC2626]/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🍶</span>
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-3">
                Sake Pairing
              </h3>
              <p className="text-[#1F2937]/70">
                Pilihan sake premium yang dipasangkan sempurna dengan setiap hidangan oleh sommelier kami
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-[#1F2937] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-[#F59E0B] text-[#F59E0B]" />
              ))}
            </div>
            <p className="text-2xl font-serif italic leading-relaxed mb-8">
              &ldquo;Omakase di Sakura Sushi adalah pengalaman kuliner terbaik yang pernah saya
              rasakan di Jakarta. Chef Tanaka benar-benar master dalam seni sushi!&rdquo;
            </p>
            <p className="text-[#F59E0B] font-medium">- Budi Wijaya, Food Critic</p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#DC2626] text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">
              Reservasi Omakase Sekarang
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Kursi terbatas hanya 8 seats per sesi. Reservasi wajib minimal H-1
            </p>
            <Link
              href="/reservasi"
              className="inline-flex items-center gap-2 bg-white text-[#DC2626] px-8 py-4 rounded-full font-medium hover:bg-[#F59E0B] hover:text-white transition-all"
            >
              Reservasi Sekarang
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
