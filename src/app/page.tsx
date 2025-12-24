"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChefHat, Fish, Wine, Star, ArrowRight, Quote } from "lucide-react";

const menuHighlights = [
  {
    name: "Salmon Sashimi",
    pieces: "5 pcs",
    price: "Rp 85.000",
    description: "Fresh Norwegian Salmon",
    image: "🍣",
  },
  {
    name: "Omakase Set",
    pieces: "12 pcs",
    price: "Rp 450.000",
    description: "Chef's selection",
    image: "🍱",
  },
  {
    name: "Dragon Roll",
    pieces: "8 pcs",
    price: "Rp 120.000",
    description: "Unagi, avocado, tobiko",
    image: "🐉",
  },
  {
    name: "Wagyu Tataki",
    pieces: "",
    price: "Rp 250.000",
    description: "A5 Wagyu dengan ponzu",
    image: "🥩",
  },
  {
    name: "Chirashi Bowl",
    pieces: "",
    price: "Rp 180.000",
    description: "Assorted sashimi on rice",
    image: "🍚",
  },
  {
    name: "Ramen Tonkotsu",
    pieces: "",
    price: "Rp 95.000",
    description: "12-hour pork broth",
    image: "🍜",
  },
];

const testimonials = [
  {
    text: "Best sushi in Jakarta! Freshness-nya kerasa banget.",
    author: "Rina S.",
    rating: 5,
  },
  {
    text: "Omakase-nya worth every penny. Chef Tanaka luar biasa!",
    author: "Budi W.",
    rating: 5,
  },
  {
    text: "Suasana tenang, cocok untuk date night.",
    author: "Maya L.",
    rating: 5,
  },
];

const features = [
  { icon: Fish, label: "Fresh Imported", desc: "Langsung dari Tsukiji" },
  { icon: ChefHat, label: "Itamae Berpengalaman", desc: "25+ tahun pengalaman" },
  { icon: Wine, label: "Sake Selection", desc: "Premium Japanese sake" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden japanese-pattern">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFBF0] via-transparent to-[#FFFBF0]" />

        {/* Japanese circle decoration */}
        <div className="absolute top-20 right-10 w-64 h-64 rounded-full border-4 border-[#DC2626]/10 opacity-50" />
        <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full border-4 border-[#FFB7C5]/30 opacity-50" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-[#DC2626]/10 px-6 py-2 rounded-full mb-8"
            >
              <span className="text-2xl">🏯</span>
              <span className="text-[#DC2626] font-medium">いらっしゃいませ - Selamat Datang</span>
            </motion.div>

            {/* Main Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#1F2937] mb-6 font-serif leading-tight">
              Pengalaman Kuliner
              <br />
              <span className="text-[#DC2626]">Jepang Autentik</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-[#1F2937]/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              Sushi segar dengan ikan import langsung dari Tsukiji Market.
              Chef berpengalaman lebih dari 20 tahun.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/menu"
                className="group bg-[#DC2626] text-white px-8 py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all flex items-center gap-2"
              >
                Lihat Menu
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/reservasi"
                className="px-8 py-4 rounded-full font-medium border-2 border-[#1F2937] text-[#1F2937] hover:bg-[#1F2937] hover:text-white transition-all"
              >
                Reservasi
              </Link>
            </div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-8 mt-16"
            >
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#DC2626]/10 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-[#DC2626]" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-[#1F2937]">{feature.label}</p>
                    <p className="text-sm text-[#1F2937]/60">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-[#1F2937]/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-[#DC2626] rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Menu Highlights Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">おすすめ</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Menu Pilihan
            </h2>
            <p className="text-[#1F2937]/60 mt-4 max-w-xl mx-auto">
              Hidangan terbaik kami yang diracik dengan bahan-bahan premium berkualitas tinggi
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuHighlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-[#FFFBF0] p-6 rounded-2xl hover:shadow-xl transition-all duration-300 border border-[#DC2626]/10"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-5xl">{item.image}</span>
                  <span className="bg-[#DC2626] text-white text-sm px-3 py-1 rounded-full">
                    {item.price}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-1">
                  {item.name}
                </h3>
                {item.pieces && (
                  <span className="text-[#DC2626] text-sm font-medium">{item.pieces}</span>
                )}
                <p className="text-[#1F2937]/60 mt-2">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-[#DC2626] font-medium hover:gap-4 transition-all"
            >
              Lihat Semua Menu
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Omakase Section */}
      <section className="py-24 bg-[#1F2937] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl font-serif">お</div>
          <div className="absolute bottom-10 right-10 text-9xl font-serif">任</div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#F59E0B] font-medium">お任せ</span>
              <h2 className="text-3xl md:text-5xl font-bold mt-2 font-serif mb-6">
                Omakase Experience
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                Percayakan pada Chef. Pengalaman fine dining Jepang dengan menu yang dipilih
                langsung oleh Itamae kami berdasarkan bahan terbaik hari ini.
              </p>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                  <div>
                    <h4 className="font-semibold">8 Course</h4>
                    <p className="text-white/60 text-sm">Perfect for first-timers</p>
                  </div>
                  <span className="text-[#F59E0B] font-bold text-xl">Rp 650.000</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl border border-[#F59E0B]">
                  <div>
                    <h4 className="font-semibold">12 Course</h4>
                    <p className="text-white/60 text-sm">Most popular choice</p>
                  </div>
                  <span className="text-[#F59E0B] font-bold text-xl">Rp 950.000</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                  <div>
                    <h4 className="font-semibold">Premium 15 Course</h4>
                    <p className="text-white/60 text-sm">Ultimate experience</p>
                  </div>
                  <span className="text-[#F59E0B] font-bold text-xl">Rp 1.500.000</span>
                </div>
              </div>

              <Link
                href="/omakase"
                className="inline-flex items-center gap-2 bg-[#DC2626] text-white px-8 py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all mt-8"
              >
                Pelajari Lebih Lanjut
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-[#DC2626]/20 to-[#F59E0B]/20 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-9xl">🍣</span>
                  <p className="text-white/80 mt-4 font-serif text-xl">Omakase</p>
                  <p className="text-[#F59E0B]">Chef&apos;s Choice</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#F59E0B] text-[#1F2937] p-6 rounded-2xl">
                <p className="font-bold text-2xl">25+</p>
                <p className="text-sm">Tahun Pengalaman</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-24 bg-[#FFFBF0] japanese-pattern">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-[#DC2626]/10 to-[#FFB7C5]/20 flex items-center justify-center relative overflow-hidden">
                <div className="text-center">
                  <span className="text-[150px]">👨‍🍳</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1F2937] to-transparent p-6">
                  <h3 className="text-white font-bold text-2xl font-serif">Chef Tanaka Hiroshi</h3>
                  <p className="text-white/70">Head Itamae</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <span className="text-[#DC2626] font-medium">料理長</span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif mb-6">
                Bertemu Chef Kami
              </h2>
              <p className="text-[#1F2937]/70 text-lg leading-relaxed mb-6">
                Chef Tanaka Hiroshi membawa lebih dari 25 tahun pengalaman dalam seni
                kuliner Jepang. Beliau menjalani pelatihan di Tokyo dan mengasah
                kemampuannya di restoran-restoran terkenal di Singapura sebelum
                bergabung dengan Sakura Sushi.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#DC2626] rounded-full" />
                  <span className="text-[#1F2937]/80">25 tahun pengalaman</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#DC2626] rounded-full" />
                  <span className="text-[#1F2937]/80">Apprentice di Tokyo, Jepang</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#DC2626] rounded-full" />
                  <span className="text-[#1F2937]/80">Bekerja di restoran bintang Michelin, Singapore</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#DC2626] rounded-full" />
                  <span className="text-[#1F2937]/80">Spesialis Edomae Sushi</span>
                </li>
              </ul>
              <Link
                href="/tentang"
                className="inline-flex items-center gap-2 text-[#DC2626] font-medium hover:gap-4 transition-all"
              >
                Kenali Tim Kami
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">お客様の声</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Apa Kata Pelanggan
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#FFFBF0] p-8 rounded-2xl relative"
              >
                <Quote className="w-10 h-10 text-[#DC2626]/20 absolute top-6 right-6" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>
                <p className="text-[#1F2937] text-lg mb-6 leading-relaxed">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <p className="text-[#DC2626] font-medium">{testimonial.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambiance Section */}
      <section className="py-24 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">雰囲気</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Suasana Kami
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="col-span-2 row-span-2 aspect-square bg-gradient-to-br from-[#DC2626]/10 to-[#FFB7C5]/20 rounded-2xl flex items-center justify-center"
            >
              <div className="text-center">
                <span className="text-8xl">🏯</span>
                <p className="text-[#1F2937] font-serif mt-4">Japanese Minimalist Interior</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="aspect-square bg-gradient-to-br from-[#F59E0B]/10 to-[#DC2626]/10 rounded-2xl flex items-center justify-center"
            >
              <div className="text-center">
                <span className="text-5xl">🪑</span>
                <p className="text-[#1F2937] text-sm mt-2">Tatami Room</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="aspect-square bg-gradient-to-br from-[#FFB7C5]/20 to-[#F59E0B]/10 rounded-2xl flex items-center justify-center"
            >
              <div className="text-center">
                <span className="text-5xl">🍶</span>
                <p className="text-[#1F2937] text-sm mt-2">Sake Bar</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="aspect-square bg-gradient-to-br from-[#DC2626]/10 to-[#1F2937]/10 rounded-2xl flex items-center justify-center"
            >
              <div className="text-center">
                <span className="text-5xl">🪷</span>
                <p className="text-[#1F2937] text-sm mt-2">Zen Garden</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="aspect-square bg-gradient-to-br from-[#1F2937]/10 to-[#DC2626]/10 rounded-2xl flex items-center justify-center"
            >
              <div className="text-center">
                <span className="text-5xl">🍣</span>
                <p className="text-[#1F2937] text-sm mt-2">Sushi Counter</p>
                <p className="text-[#DC2626] text-xs">8 Seats</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-[#1F2937] rounded-2xl p-8 text-white text-center"
          >
            <p className="text-lg mb-2">Total Kapasitas</p>
            <p className="text-5xl font-bold text-[#F59E0B] font-serif">60 Seats</p>
            <p className="text-white/60 mt-2">Private Room (Tatami) Tersedia</p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#DC2626] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[300px] font-serif">桜</div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-serif">
              Siap untuk Pengalaman Autentik?
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
              Reservasi meja Anda sekarang dan nikmati perjalanan kuliner Jepang yang tak terlupakan
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/reservasi"
                className="bg-white text-[#DC2626] px-8 py-4 rounded-full font-medium hover:bg-[#F59E0B] hover:text-white transition-all"
              >
                Reservasi Sekarang
              </Link>
              <Link
                href="/kontak"
                className="border-2 border-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-[#DC2626] transition-all"
              >
                Hubungi Kami
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
