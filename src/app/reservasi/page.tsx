"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, Clock, Users, Phone, Mail, User, MessageSquare, Check, Star, Gift, Shield, CreditCard, ArrowRight, Info, Award } from "lucide-react";

const timeSlots = [
  "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"
];

const seatingOptions = [
  { id: "regular", name: "Regular Table", desc: "Meja biasa di area utama", icon: "🪑", capacity: "2-6 pax", price: "No min. spend" },
  { id: "counter", name: "Sushi Counter", desc: "8 seats - duduk depan chef", icon: "🍣", capacity: "1-2 pax", price: "Omakase only" },
  { id: "tatami", name: "Tatami Room", desc: "Private room tradisional", icon: "🏯", capacity: "4-12 pax", price: "Min. Rp 500K/pax" },
];

const specialPackages = [
  {
    name: "Birthday Package",
    price: "Rp 250.000",
    priceNote: "tambahan",
    features: ["Kue ulang tahun custom", "Dekorasi meja spesial", "Lagu happy birthday", "Photo session"],
    icon: "🎂",
    popular: true,
  },
  {
    name: "Anniversary Package",
    price: "Rp 350.000",
    priceNote: "tambahan",
    features: ["Bunga meja cantik", "Champagne/wine 1 btl", "Dessert spesial couple", "Photo session"],
    icon: "💕",
    popular: false,
  },
  {
    name: "Proposal Package",
    price: "Rp 500.000",
    priceNote: "tambahan",
    features: ["Dekorasi romantis", "Private tatami room", "Menu omakase special", "Photo & video"],
    icon: "💍",
    popular: false,
  },
];

const testimonials = [
  {
    name: "Andi Wijaya",
    event: "Anniversary Dinner",
    content: "Reservasi sangat mudah dan tim sangat responsif. Surprise untuk istri saya berjalan sempurna!",
    rating: 5,
    avatar: "A",
  },
  {
    name: "Linda Chen",
    event: "Business Dinner",
    content: "Private room sangat cocok untuk meeting dengan client. Makanan excellent, service impeccable.",
    rating: 5,
    avatar: "L",
  },
  {
    name: "Robert Tanaka",
    event: "Birthday Celebration",
    content: "Paket birthday sangat worth it! Kuenya enak, dekorasinya cantik. Anak-anak senang sekali.",
    rating: 5,
    avatar: "R",
  },
];

const faqs = [
  {
    question: "Berapa lama waktu reservasi disimpan?",
    answer: "Reservasi akan disimpan selama 15 menit dari waktu yang dijadwalkan. Jika Anda terlambat, silakan hubungi kami untuk konfirmasi."
  },
  {
    question: "Apakah bisa cancel atau reschedule?",
    answer: "Pembatalan gratis hingga 3 jam sebelum jadwal. Untuk Omakase dan Tatami Room, pembatalan kurang dari 24 jam akan dikenakan biaya 50%."
  },
  {
    question: "Bagaimana kebijakan untuk anak-anak?",
    answer: "Anak-anak welcome! Kami menyediakan kids menu dan baby chair. Untuk omakase, disarankan usia 12+ tahun."
  },
  {
    question: "Apakah bisa request menu khusus?",
    answer: "Tentu! Informasikan alergi atau dietary restriction saat reservasi. Kami akan menyesuaikan menu untuk Anda."
  },
];

const whyBookWithUs = [
  { icon: Shield, title: "Konfirmasi Instan", desc: "Reservasi dikonfirmasi langsung via email & WhatsApp" },
  { icon: Gift, title: "Special Surprise", desc: "Kami bantu persiapkan surprise untuk orang tersayang" },
  { icon: Star, title: "Priority Seating", desc: "Tamu yang reservasi mendapat prioritas tempat duduk" },
  { icon: CreditCard, title: "Flexible Payment", desc: "Bayar di tempat, tidak perlu deposit untuk regular table" },
];

const stats = [
  { number: "15 min", label: "Waktu tunggu reservasi", icon: "⏰" },
  { number: "99%", label: "Confirmation rate", icon: "✅" },
  { number: "24/7", label: "Online booking", icon: "🌐" },
  { number: "5K+", label: "Happy reservations", icon: "😊" },
];

export default function ReservasiPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    seating: "regular",
    occasion: "",
    specialPackage: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#FFFBF0] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-8 md:p-12 max-w-lg w-full text-center shadow-xl"
        >
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1F2937] font-serif mb-4">
            Reservasi Berhasil!
          </h2>
          <p className="text-[#1F2937]/70 mb-4">
            Terima kasih, <strong>{formData.name}</strong>!
          </p>
          <div className="bg-[#FFFBF0] rounded-xl p-4 mb-6 text-left">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-[#1F2937]/60">Tanggal</p>
                <p className="font-semibold text-[#1F2937]">{formData.date}</p>
              </div>
              <div>
                <p className="text-[#1F2937]/60">Waktu</p>
                <p className="font-semibold text-[#1F2937]">{formData.time}</p>
              </div>
              <div>
                <p className="text-[#1F2937]/60">Jumlah Tamu</p>
                <p className="font-semibold text-[#1F2937]">{formData.guests} orang</p>
              </div>
              <div>
                <p className="text-[#1F2937]/60">Tempat</p>
                <p className="font-semibold text-[#1F2937]">
                  {seatingOptions.find(s => s.id === formData.seating)?.name}
                </p>
              </div>
            </div>
          </div>
          <p className="text-[#1F2937]/70 mb-6 text-sm">
            Konfirmasi telah dikirim ke <strong>{formData.email}</strong>.
            Kami akan menghubungi Anda via WhatsApp untuk konfirmasi final.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => {
                setSubmitted(false);
                setStep(1);
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  date: "",
                  time: "",
                  guests: "2",
                  seating: "regular",
                  occasion: "",
                  specialPackage: "",
                  notes: "",
                });
              }}
              className="bg-[#DC2626] text-white px-6 py-3 rounded-full font-medium hover:bg-[#b91c1c] transition-all"
            >
              Buat Reservasi Lain
            </button>
            <Link
              href="/"
              className="bg-[#1F2937] text-white px-6 py-3 rounded-full font-medium hover:bg-[#DC2626] transition-all"
            >
              Kembali ke Home
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFBF0]">
      {/* Hero */}
      <section className="py-20 bg-[#1F2937] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 text-9xl font-serif">予</div>
          <div className="absolute bottom-10 left-10 text-9xl font-serif">約</div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-[#F59E0B]">ご予約</span>
            <h1 className="text-4xl md:text-6xl font-bold mt-2 font-serif">Reservasi</h1>
            <p className="text-white/70 mt-4 max-w-xl mx-auto">
              Pesan meja Anda dan nikmati pengalaman kuliner Jepang autentik
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                  <span>{stat.icon}</span>
                  <span className="font-bold">{stat.number}</span>
                  <span className="text-white/70 text-sm">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Book With Us */}
      <section className="py-12 bg-white border-b border-[#DC2626]/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {whyBookWithUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-full bg-[#DC2626]/10 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="w-6 h-6 text-[#DC2626]" />
                </div>
                <h3 className="font-semibold text-[#1F2937] text-sm">{item.title}</h3>
                <p className="text-[#1F2937]/60 text-xs mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Sidebar Info */}
              <div className="lg:col-span-1 order-2 lg:order-1">
                <div className="sticky top-28 space-y-6">
                  {/* Info Card */}
                  <div className="bg-white rounded-2xl p-6 border border-[#DC2626]/10">
                    <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-6">
                      Informasi Reservasi
                    </h3>

                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <Clock className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-[#1F2937]">Jam Operasional</p>
                          <p className="text-sm text-[#1F2937]/60">Lunch: 11:00 - 14:00</p>
                          <p className="text-sm text-[#1F2937]/60">Dinner: 18:00 - 22:00</p>
                          <p className="text-xs text-[#DC2626] mt-1">Tutup setiap Senin</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <Phone className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-[#1F2937]">Telepon</p>
                          <p className="text-sm text-[#1F2937]/60">(021) 1234-5678</p>
                          <p className="text-sm text-[#1F2937]/60">WA: +62 812-3456-7890</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <Mail className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-[#1F2937]">Email</p>
                          <p className="text-sm text-[#1F2937]/60">reservasi@sakurasushi.id</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Important Notes */}
                  <div className="bg-[#F59E0B]/10 rounded-2xl p-6">
                    <div className="flex items-start gap-3">
                      <Info className="w-5 h-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-[#1F2937]">Catatan Penting</p>
                        <ul className="text-sm text-[#1F2937]/70 mt-2 space-y-2">
                          <li>• Omakase & Tatami: reservasi min. H-1</li>
                          <li>• Pembatalan &lt;3 jam = biaya 50%</li>
                          <li>• Reservasi disimpan 15 menit</li>
                          <li>• Smart casual dress code</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Need Help */}
                  <div className="bg-[#1F2937] text-white rounded-2xl p-6">
                    <h4 className="font-semibold mb-3">Butuh Bantuan?</h4>
                    <p className="text-white/70 text-sm mb-4">
                      Untuk grup besar (10+ orang) atau event khusus, hubungi kami langsung
                    </p>
                    <Link
                      href="/kontak"
                      className="inline-flex items-center gap-2 bg-[#DC2626] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#b91c1c] transition-all"
                    >
                      Hubungi Kami
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-2 order-1 lg:order-2">
                {/* Progress Steps */}
                <div className="flex items-center justify-center mb-8">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          step >= s ? "bg-[#DC2626] text-white" : "bg-[#DC2626]/10 text-[#1F2937]/40"
                        }`}
                      >
                        {step > s ? <Check className="w-5 h-5" /> : s}
                      </div>
                      {s < 3 && (
                        <div className={`w-12 md:w-24 h-1 ${step > s ? "bg-[#DC2626]" : "bg-[#DC2626]/10"}`} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-center gap-8 mb-8 text-sm">
                  <span className={step >= 1 ? "text-[#DC2626] font-medium" : "text-[#1F2937]/40"}>Tanggal & Waktu</span>
                  <span className={step >= 2 ? "text-[#DC2626] font-medium" : "text-[#1F2937]/40"}>Data Diri</span>
                  <span className={step >= 3 ? "text-[#DC2626] font-medium" : "text-[#1F2937]/40"}>Konfirmasi</span>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-8 border border-[#DC2626]/10">
                  {/* Step 1: Date & Time */}
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-6">
                        Pilih Tanggal & Waktu
                      </h3>

                      {/* Date */}
                      <div>
                        <label className="block text-sm font-medium text-[#1F2937] mb-2">
                          Tanggal *
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1F2937]/40" />
                          <input
                            type="date"
                            required
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full pl-12 pr-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0]"
                          />
                        </div>
                      </div>

                      {/* Guests */}
                      <div>
                        <label className="block text-sm font-medium text-[#1F2937] mb-2">
                          Jumlah Tamu *
                        </label>
                        <div className="relative">
                          <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1F2937]/40" />
                          <select
                            required
                            value={formData.guests}
                            onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                            className="w-full pl-12 pr-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0] appearance-none"
                          >
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                              <option key={n} value={n}>{n} orang</option>
                            ))}
                            <option value="10+">Lebih dari 10 orang</option>
                          </select>
                        </div>
                      </div>

                      {/* Time */}
                      <div>
                        <label className="block text-sm font-medium text-[#1F2937] mb-2">
                          Waktu *
                        </label>
                        <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
                          {timeSlots.map((time) => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setFormData({ ...formData, time })}
                              className={`py-2 rounded-lg text-sm font-medium transition-all ${
                                formData.time === time
                                  ? "bg-[#DC2626] text-white"
                                  : "bg-[#FFFBF0] text-[#1F2937] hover:bg-[#DC2626]/10 border border-[#DC2626]/10"
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Seating */}
                      <div>
                        <label className="block text-sm font-medium text-[#1F2937] mb-2">
                          Pilihan Tempat Duduk
                        </label>
                        <div className="grid md:grid-cols-3 gap-4">
                          {seatingOptions.map((option) => (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => setFormData({ ...formData, seating: option.id })}
                              className={`p-4 rounded-xl text-left transition-all ${
                                formData.seating === option.id
                                  ? "bg-[#DC2626] text-white"
                                  : "bg-[#FFFBF0] hover:bg-[#DC2626]/10 border border-[#DC2626]/10"
                              }`}
                            >
                              <span className="text-2xl">{option.icon}</span>
                              <p className={`font-medium mt-2 ${formData.seating === option.id ? "text-white" : "text-[#1F2937]"}`}>
                                {option.name}
                              </p>
                              <p className={`text-xs ${formData.seating === option.id ? "text-white/70" : "text-[#1F2937]/60"}`}>
                                {option.capacity} • {option.price}
                              </p>
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={nextStep}
                        disabled={!formData.date || !formData.time}
                        className="w-full mt-4 bg-[#DC2626] text-white py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Lanjutkan
                      </button>
                    </motion.div>
                  )}

                  {/* Step 2: Personal Info */}
                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-6">
                        Data Diri
                      </h3>

                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div>
                          <label className="block text-sm font-medium text-[#1F2937] mb-2">
                            Nama Lengkap *
                          </label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1F2937]/40" />
                            <input
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              className="w-full pl-12 pr-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0]"
                              placeholder="Nama Anda"
                            />
                          </div>
                        </div>

                        {/* Phone */}
                        <div>
                          <label className="block text-sm font-medium text-[#1F2937] mb-2">
                            Nomor Telepon *
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1F2937]/40" />
                            <input
                              type="tel"
                              required
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="w-full pl-12 pr-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0]"
                              placeholder="08xxxxxxxxxx"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-[#1F2937] mb-2">
                          Email *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1F2937]/40" />
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full pl-12 pr-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0]"
                            placeholder="email@example.com"
                          />
                        </div>
                      </div>

                      {/* Occasion */}
                      <div>
                        <label className="block text-sm font-medium text-[#1F2937] mb-2">
                          Acara Spesial (opsional)
                        </label>
                        <select
                          value={formData.occasion}
                          onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                          className="w-full px-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0]"
                        >
                          <option value="">Pilih acara</option>
                          <option value="birthday">Ulang Tahun</option>
                          <option value="anniversary">Anniversary</option>
                          <option value="proposal">Proposal</option>
                          <option value="business">Business Dinner</option>
                          <option value="date">Date Night</option>
                          <option value="other">Lainnya</option>
                        </select>
                      </div>

                      {/* Special Packages */}
                      {formData.occasion && formData.occasion !== "business" && formData.occasion !== "other" && (
                        <div>
                          <label className="block text-sm font-medium text-[#1F2937] mb-2">
                            Tambah Paket Spesial? (opsional)
                          </label>
                          <div className="grid md:grid-cols-3 gap-4">
                            {specialPackages.map((pkg) => (
                              <button
                                key={pkg.name}
                                type="button"
                                onClick={() => setFormData({
                                  ...formData,
                                  specialPackage: formData.specialPackage === pkg.name ? "" : pkg.name
                                })}
                                className={`p-4 rounded-xl text-left transition-all relative ${
                                  formData.specialPackage === pkg.name
                                    ? "bg-[#DC2626] text-white"
                                    : "bg-[#FFFBF0] hover:bg-[#DC2626]/10 border border-[#DC2626]/10"
                                }`}
                              >
                                {pkg.popular && (
                                  <span className="absolute -top-2 -right-2 bg-[#F59E0B] text-white text-xs px-2 py-0.5 rounded-full">
                                    Popular
                                  </span>
                                )}
                                <span className="text-2xl">{pkg.icon}</span>
                                <p className={`font-medium mt-2 text-sm ${formData.specialPackage === pkg.name ? "text-white" : "text-[#1F2937]"}`}>
                                  {pkg.name}
                                </p>
                                <p className={`text-xs ${formData.specialPackage === pkg.name ? "text-white/70" : "text-[#DC2626]"}`}>
                                  +{pkg.price}
                                </p>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Notes */}
                      <div>
                        <label className="block text-sm font-medium text-[#1F2937] mb-2">
                          Catatan Tambahan (opsional)
                        </label>
                        <div className="relative">
                          <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-[#1F2937]/40" />
                          <textarea
                            rows={3}
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            className="w-full pl-12 pr-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0] resize-none"
                            placeholder="Alergi makanan, permintaan khusus, surprise, dll."
                          />
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={prevStep}
                          className="flex-1 bg-[#FFFBF0] text-[#1F2937] py-4 rounded-full font-medium hover:bg-[#DC2626]/10 transition-all border border-[#DC2626]/10"
                        >
                          Kembali
                        </button>
                        <button
                          type="button"
                          onClick={nextStep}
                          disabled={!formData.name || !formData.phone || !formData.email}
                          className="flex-1 bg-[#DC2626] text-white py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Lanjutkan
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Confirmation */}
                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-6">
                        Konfirmasi Reservasi
                      </h3>

                      <div className="bg-[#FFFBF0] rounded-xl p-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-[#1F2937]/60 text-sm">Nama</p>
                            <p className="font-semibold text-[#1F2937]">{formData.name}</p>
                          </div>
                          <div>
                            <p className="text-[#1F2937]/60 text-sm">Telepon</p>
                            <p className="font-semibold text-[#1F2937]">{formData.phone}</p>
                          </div>
                          <div>
                            <p className="text-[#1F2937]/60 text-sm">Email</p>
                            <p className="font-semibold text-[#1F2937]">{formData.email}</p>
                          </div>
                          <div>
                            <p className="text-[#1F2937]/60 text-sm">Tanggal</p>
                            <p className="font-semibold text-[#1F2937]">{formData.date}</p>
                          </div>
                          <div>
                            <p className="text-[#1F2937]/60 text-sm">Waktu</p>
                            <p className="font-semibold text-[#1F2937]">{formData.time}</p>
                          </div>
                          <div>
                            <p className="text-[#1F2937]/60 text-sm">Jumlah Tamu</p>
                            <p className="font-semibold text-[#1F2937]">{formData.guests} orang</p>
                          </div>
                          <div>
                            <p className="text-[#1F2937]/60 text-sm">Tempat</p>
                            <p className="font-semibold text-[#1F2937]">
                              {seatingOptions.find(s => s.id === formData.seating)?.name}
                            </p>
                          </div>
                          {formData.occasion && (
                            <div>
                              <p className="text-[#1F2937]/60 text-sm">Acara</p>
                              <p className="font-semibold text-[#1F2937] capitalize">{formData.occasion}</p>
                            </div>
                          )}
                          {formData.specialPackage && (
                            <div className="md:col-span-2">
                              <p className="text-[#1F2937]/60 text-sm">Paket Spesial</p>
                              <p className="font-semibold text-[#DC2626]">{formData.specialPackage}</p>
                            </div>
                          )}
                          {formData.notes && (
                            <div className="md:col-span-2">
                              <p className="text-[#1F2937]/60 text-sm">Catatan</p>
                              <p className="font-semibold text-[#1F2937]">{formData.notes}</p>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="bg-[#DC2626]/5 rounded-xl p-4 flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-[#1F2937]/70">
                          Dengan mengklik &ldquo;Konfirmasi Reservasi&rdquo;, Anda menyetujui kebijakan reservasi kami termasuk kebijakan pembatalan.
                        </p>
                      </div>

                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={prevStep}
                          className="flex-1 bg-[#FFFBF0] text-[#1F2937] py-4 rounded-full font-medium hover:bg-[#DC2626]/10 transition-all border border-[#DC2626]/10"
                        >
                          Kembali
                        </button>
                        <button
                          type="submit"
                          className="flex-1 bg-[#DC2626] text-white py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all"
                        >
                          Konfirmasi Reservasi
                        </button>
                      </div>
                    </motion.div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Packages Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">特別パッケージ</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">
              Paket Spesial
            </h2>
            <p className="text-[#1F2937]/70 mt-2">
              Rayakan momen spesial Anda bersama kami
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {specialPackages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-2xl p-6 relative ${
                  pkg.popular ? "bg-[#1F2937] text-white" : "bg-[#FFFBF0] border border-[#DC2626]/10"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F59E0B] text-white text-xs px-3 py-1 rounded-full font-medium">
                    Most Popular
                  </div>
                )}
                <span className="text-5xl">{pkg.icon}</span>
                <h3 className="text-xl font-bold font-serif mt-4">{pkg.name}</h3>
                <p className={`mt-2 ${pkg.popular ? "text-[#F59E0B]" : "text-[#DC2626]"}`}>
                  <span className="text-2xl font-bold">{pkg.price}</span>
                  <span className={pkg.popular ? "text-white/60" : "text-[#1F2937]/60"}> /{pkg.priceNote}</span>
                </p>
                <ul className="mt-4 space-y-2">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Check className={`w-4 h-4 flex-shrink-0 ${pkg.popular ? "text-[#F59E0B]" : "text-[#DC2626]"}`} />
                      <span className={pkg.popular ? "text-white/80" : "text-[#1F2937]/70"}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">お客様の声</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">
              Pengalaman Tamu Kami
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl border border-[#DC2626]/10"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>
                <p className="text-[#1F2937]/70 italic">&ldquo;{testimonial.content}&rdquo;</p>
                <div className="flex items-center gap-3 mt-4">
                  <div className="w-10 h-10 rounded-full bg-[#DC2626] flex items-center justify-center">
                    <span className="text-white font-bold">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#1F2937]">{testimonial.name}</p>
                    <p className="text-[#1F2937]/60 text-sm">{testimonial.event}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">FAQ</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">
              Pertanyaan Umum
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#FFFBF0] p-6 rounded-xl border border-[#DC2626]/10"
              >
                <h3 className="font-bold text-[#1F2937]">{faq.question}</h3>
                <p className="text-[#1F2937]/70 mt-2">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gift Card CTA */}
      <section className="py-16 bg-[#1F2937] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#F59E0B]">ギフトカード</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 font-serif">
                Gift Card
              </h2>
              <p className="text-white/70 mt-4 mb-6">
                Berikan pengalaman kuliner Jepang autentik sebagai hadiah untuk orang tersayang.
                Gift card tersedia mulai dari Rp 500.000.
              </p>
              <Link
                href="/kontak"
                className="inline-flex items-center gap-2 bg-[#DC2626] text-white px-6 py-3 rounded-full font-medium hover:bg-[#b91c1c] transition-all"
              >
                <Gift className="w-5 h-5" />
                Pesan Gift Card
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-[#F59E0B]/20 to-[#DC2626]/20 rounded-2xl flex items-center justify-center">
                <span className="text-[100px]">🎁</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
