"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  User,
  MessageSquare,
  Check,
  Instagram,
  ArrowRight,
  Car,
  Train,
  Building,
  MapPinned,
  Navigation,
  AlertCircle,
  Calendar,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Alamat",
    content: "Jl. Sudirman No. 123, Senayan",
    subcontent: "Jakarta Selatan 12190",
    action: "Lihat di Maps",
    actionLink: "https://maps.google.com",
  },
  {
    icon: Phone,
    title: "Telepon",
    content: "(021) 1234-5678",
    subcontent: "WhatsApp: +62 812-3456-7890",
    action: "Hubungi Sekarang",
    actionLink: "tel:+622112345678",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@sakurasushi.id",
    subcontent: "reservasi@sakurasushi.id",
    action: "Kirim Email",
    actionLink: "mailto:info@sakurasushi.id",
  },
  {
    icon: Clock,
    title: "Jam Operasional",
    content: "Selasa - Minggu",
    subcontent: "Senin: Tutup",
    action: "Reservasi",
    actionLink: "/reservasi",
  },
];

const operatingHours = [
  { day: "Senin", hours: "Tutup", closed: true },
  { day: "Selasa", hours: "11:00 - 14:00, 18:00 - 22:00", closed: false },
  { day: "Rabu", hours: "11:00 - 14:00, 18:00 - 22:00", closed: false },
  { day: "Kamis", hours: "11:00 - 14:00, 18:00 - 22:00", closed: false },
  { day: "Jumat", hours: "11:00 - 14:00, 18:00 - 23:00", closed: false },
  { day: "Sabtu", hours: "11:00 - 14:00, 18:00 - 23:00", closed: false },
  { day: "Minggu", hours: "11:00 - 14:00, 18:00 - 22:00", closed: false },
];

const transportOptions = [
  {
    icon: Car,
    title: "Dengan Mobil",
    details: [
      "Dari Thamrin: 15 menit via Jl. Sudirman",
      "Dari TB Simatupang: 25 menit via tol",
      "Parkir tersedia di basement (100+ mobil)",
    ],
  },
  {
    icon: Train,
    title: "Dengan MRT/TransJakarta",
    details: [
      "MRT Senayan: jalan kaki 5 menit",
      "TransJakarta Halte Senayan: 3 menit",
      "Commuter Line: Sudirman Station + MRT",
    ],
  },
  {
    icon: Building,
    title: "Landmark Terdekat",
    details: [
      "Seberang Senayan City Mall",
      "Samping Gedung Ariobimo Sentral",
      "200m dari Hotel Grand Hyatt",
    ],
  },
];

const faqs = [
  {
    question: "Apakah Sakura Sushi buka setiap hari?",
    answer: "Kami buka setiap hari kecuali Senin. Jam operasional: Lunch 11:00-14:00, Dinner 18:00-22:00 (Jumat-Sabtu sampai 23:00)."
  },
  {
    question: "Bagaimana cara membuat reservasi?",
    answer: "Anda bisa reservasi melalui halaman Reservasi di website kami, menghubungi via WhatsApp di +62 812-3456-7890, atau telepon ke (021) 1234-5678."
  },
  {
    question: "Apakah ada biaya parkir?",
    answer: "Parkir gratis untuk pelanggan dengan minimum pembelanjaan Rp 300.000. Validasi parkir bisa dilakukan di kasir."
  },
  {
    question: "Apakah bisa takeaway atau delivery?",
    answer: "Ya! Kami melayani takeaway dan delivery via GoFood dan GrabFood. Untuk pesanan besar, silakan hubungi kami langsung."
  },
  {
    question: "Apakah ada private room untuk acara?",
    answer: "Ya, kami memiliki Tatami Room untuk 4-12 orang. Reservasi minimal H-1 dengan minimum spending Rp 500.000 per orang."
  },
  {
    question: "Metode pembayaran apa saja yang diterima?",
    answer: "Kami menerima Cash, Debit/Credit Card (Visa, Mastercard, BCA, Mandiri), GoPay, OVO, DANA, dan transfer bank."
  },
];

const socialLinks = [
  { name: "Instagram", icon: Instagram, handle: "@sakurasushi.id", link: "https://instagram.com/sakurasushi.id", followers: "15K" },
  { name: "TikTok", emoji: "🎵", handle: "@sakurasushi.id", link: "https://tiktok.com/@sakurasushi.id", followers: "8K" },
  { name: "Facebook", emoji: "📘", handle: "Sakura Sushi Jakarta", link: "https://facebook.com/sakurasushijakarta", followers: "12K" },
];

const inquiryTypes = [
  { value: "general", label: "Pertanyaan Umum" },
  { value: "reservation", label: "Reservasi" },
  { value: "catering", label: "Catering" },
  { value: "event", label: "Private Event" },
  { value: "partnership", label: "Kerjasama / Partnership" },
  { value: "career", label: "Karir" },
  { value: "feedback", label: "Feedback / Saran" },
  { value: "complaint", label: "Keluhan" },
];

export default function KontakPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "general",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFBF0]">
      {/* Hero */}
      <section className="py-20 bg-[#1F2937] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 text-9xl font-serif">連</div>
          <div className="absolute bottom-10 left-10 text-9xl font-serif">絡</div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-[#F59E0B]">お問い合わせ</span>
            <h1 className="text-4xl md:text-6xl font-bold mt-2 font-serif">Kontak Kami</h1>
            <p className="text-white/70 mt-4 max-w-xl mx-auto">
              Ada pertanyaan? Kami siap membantu Anda
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#FFFBF0] rounded-2xl p-6 border border-[#DC2626]/10 hover:border-[#DC2626]/30 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-[#DC2626]/10 flex items-center justify-center mb-4">
                  <info.icon className="w-6 h-6 text-[#DC2626]" />
                </div>
                <h3 className="font-bold text-[#1F2937] text-lg">{info.title}</h3>
                <p className="text-[#1F2937] mt-2">{info.content}</p>
                <p className="text-[#1F2937]/60 text-sm">{info.subcontent}</p>
                <a
                  href={info.actionLink}
                  className="inline-flex items-center gap-1 text-[#DC2626] text-sm font-medium mt-4 hover:underline"
                >
                  {info.action}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-[#DC2626] font-medium">メッセージ</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif mb-6">
                  Kirim Pesan
                </h2>

                {submitted ? (
                  <div className="bg-white rounded-2xl p-8 border border-[#DC2626]/10 text-center">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1F2937] font-serif">Pesan Terkirim!</h3>
                    <p className="text-[#1F2937]/70 mt-2">
                      Terima kasih telah menghubungi kami. Tim kami akan merespons dalam 1x24 jam.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          inquiryType: "general",
                          subject: "",
                          message: "",
                        });
                      }}
                      className="mt-6 bg-[#DC2626] text-white px-6 py-3 rounded-full font-medium hover:bg-[#b91c1c] transition-all"
                    >
                      Kirim Pesan Lagi
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-8 border border-[#DC2626]/10">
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
                          Nomor Telepon
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1F2937]/40" />
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full pl-12 pr-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0]"
                            placeholder="08xxxxxxxxxx"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="mt-6">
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

                    {/* Inquiry Type */}
                    <div className="mt-6">
                      <label className="block text-sm font-medium text-[#1F2937] mb-2">
                        Jenis Pertanyaan
                      </label>
                      <select
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full px-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0]"
                      >
                        {inquiryTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Subject */}
                    <div className="mt-6">
                      <label className="block text-sm font-medium text-[#1F2937] mb-2">
                        Subjek *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0]"
                        placeholder="Subjek pesan Anda"
                      />
                    </div>

                    {/* Message */}
                    <div className="mt-6">
                      <label className="block text-sm font-medium text-[#1F2937] mb-2">
                        Pesan *
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-[#1F2937]/40" />
                        <textarea
                          rows={5}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full pl-12 pr-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0] resize-none"
                          placeholder="Tuliskan pesan Anda di sini..."
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-6 bg-[#DC2626] text-white py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Kirim Pesan
                    </button>
                  </form>
                )}
              </motion.div>
            </div>

            {/* Map & Info */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-[#DC2626] font-medium">場所</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif mb-6">
                  Lokasi Kami
                </h2>

                {/* Map Placeholder */}
                <div className="bg-gradient-to-br from-[#DC2626]/10 to-[#FFB7C5]/20 rounded-2xl aspect-video flex items-center justify-center relative overflow-hidden">
                  <div className="text-center">
                    <MapPinned className="w-16 h-16 text-[#DC2626] mx-auto mb-4" />
                    <p className="text-[#1F2937] font-medium">Sakura Sushi</p>
                    <p className="text-[#1F2937]/60 text-sm">Jl. Sudirman No. 123, Senayan</p>
                  </div>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-4 right-4 bg-[#DC2626] text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-[#b91c1c] transition-all"
                  >
                    <Navigation className="w-4 h-4" />
                    Buka di Maps
                  </a>
                </div>

                {/* Operating Hours */}
                <div className="bg-white rounded-2xl p-6 mt-6 border border-[#DC2626]/10">
                  <h3 className="font-bold text-[#1F2937] text-lg mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#DC2626]" />
                    Jam Operasional
                  </h3>
                  <div className="space-y-2">
                    {operatingHours.map((item, index) => (
                      <div
                        key={index}
                        className={`flex justify-between py-2 ${
                          index !== operatingHours.length - 1 ? "border-b border-[#DC2626]/10" : ""
                        }`}
                      >
                        <span className={item.closed ? "text-[#DC2626]" : "text-[#1F2937]"}>
                          {item.day}
                        </span>
                        <span className={item.closed ? "text-[#DC2626] font-medium" : "text-[#1F2937]/70"}>
                          {item.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Get There */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">アクセス</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">
              Cara Menuju Lokasi
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {transportOptions.map((option, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#FFFBF0] rounded-2xl p-6 border border-[#DC2626]/10"
              >
                <div className="w-12 h-12 rounded-full bg-[#DC2626]/10 flex items-center justify-center mb-4">
                  <option.icon className="w-6 h-6 text-[#DC2626]" />
                </div>
                <h3 className="font-bold text-[#1F2937] text-lg mb-4">{option.title}</h3>
                <ul className="space-y-3">
                  {option.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2 text-[#1F2937]/70 text-sm">
                      <span className="text-[#DC2626]">•</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-16 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">ソーシャルメディア</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">
              Ikuti Kami
            </h2>
            <p className="text-[#1F2937]/70 mt-2">
              Dapatkan update terbaru dan behind the scenes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center border border-[#DC2626]/10 hover:border-[#DC2626]/30 transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-[#DC2626]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#DC2626]/20 transition-all">
                  {social.icon ? (
                    <social.icon className="w-8 h-8 text-[#DC2626]" />
                  ) : (
                    <span className="text-3xl">{social.emoji}</span>
                  )}
                </div>
                <h3 className="font-bold text-[#1F2937]">{social.name}</h3>
                <p className="text-[#DC2626] font-medium">{social.handle}</p>
                <p className="text-[#1F2937]/60 text-sm mt-2">{social.followers} followers</p>
              </motion.a>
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

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-[#FFFBF0] p-6 rounded-xl border border-[#DC2626]/10"
              >
                <h3 className="font-bold text-[#1F2937] flex items-start gap-2">
                  <span className="text-[#DC2626]">Q:</span>
                  {faq.question}
                </h3>
                <p className="text-[#1F2937]/70 mt-2 pl-5">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-[#1F2937] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <span className="text-[#F59E0B]">ニュースレター</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 font-serif">
              Berlangganan Newsletter
            </h2>
            <p className="text-white/70 mt-4">
              Dapatkan promo eksklusif, menu baru, dan event spesial langsung ke inbox Anda
            </p>

            {subscribed ? (
              <div className="mt-8 bg-white/10 rounded-2xl p-6">
                <Check className="w-12 h-12 text-[#F59E0B] mx-auto mb-4" />
                <p className="font-semibold text-lg">Terima kasih telah berlangganan!</p>
                <p className="text-white/70 text-sm mt-2">Anda akan menerima email konfirmasi segera.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-8 flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    type="email"
                    required
                    value={subscribeEmail}
                    onChange={(e) => setSubscribeEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-full bg-white/10 border border-white/20 focus:border-[#F59E0B] focus:outline-none text-white placeholder-white/50"
                    placeholder="Masukkan email Anda"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#DC2626] text-white px-8 py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all whitespace-nowrap"
                >
                  Berlangganan
                </button>
              </form>
            )}

            <p className="text-white/50 text-xs mt-4">
              Dengan berlangganan, Anda menyetujui untuk menerima email promosi dari kami.
              Anda dapat berhenti berlangganan kapan saja.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-8 bg-[#DC2626] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6" />
              <span className="font-medium">Butuh bantuan segera?</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a href="tel:+622112345678" className="flex items-center gap-2 hover:text-[#F59E0B] transition-colors">
                <Phone className="w-4 h-4" />
                (021) 1234-5678
              </a>
              <a href="https://wa.me/6281234567890" className="flex items-center gap-2 hover:text-[#F59E0B] transition-colors">
                <MessageSquare className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick CTA */}
      <section className="py-16 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] font-serif mb-6">
              Siap untuk Makan Bersama Kami?
            </h2>
            <p className="text-[#1F2937]/70 mb-8 max-w-xl mx-auto">
              Reservasi sekarang dan nikmati pengalaman kuliner Jepang autentik terbaik di Jakarta
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/reservasi"
                className="inline-flex items-center gap-2 bg-[#DC2626] text-white px-8 py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all"
              >
                <Calendar className="w-5 h-5" />
                Reservasi Sekarang
              </Link>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 bg-[#1F2937] text-white px-8 py-4 rounded-full font-medium hover:bg-[#DC2626] transition-all"
              >
                Lihat Menu
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
