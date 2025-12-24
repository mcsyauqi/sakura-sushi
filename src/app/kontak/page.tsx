"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook, Check } from "lucide-react";

export default function KontakPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", subject: "", message: "" });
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
            <h1 className="text-4xl md:text-6xl font-bold mt-2 font-serif">Hubungi Kami</h1>
            <p className="text-white/70 mt-4 max-w-xl mx-auto">
              Ada pertanyaan? Kami senang mendengar dari Anda
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-[#1F2937] font-serif mb-8">
                Informasi Kontak
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-[#DC2626]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#DC2626]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1F2937]">Alamat</h3>
                    <p className="text-[#1F2937]/70 mt-1">
                      Jl. Jenderal Sudirman No. 123<br />
                      Jakarta Selatan, 12190<br />
                      Indonesia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-white rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-[#DC2626]/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#DC2626]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1F2937]">Telepon</h3>
                    <p className="text-[#1F2937]/70 mt-1">
                      <a href="tel:+622112345678" className="hover:text-[#DC2626] transition-colors">
                        (021) 1234-5678
                      </a>
                    </p>
                    <p className="text-[#1F2937]/70">
                      <a href="https://wa.me/6281234567890" className="hover:text-[#DC2626] transition-colors">
                        WhatsApp: +62 812-3456-7890
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-white rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-[#DC2626]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#DC2626]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1F2937]">Email</h3>
                    <p className="text-[#1F2937]/70 mt-1">
                      <a href="mailto:info@sakurasushi.id" className="hover:text-[#DC2626] transition-colors">
                        info@sakurasushi.id
                      </a>
                    </p>
                    <p className="text-[#1F2937]/70">
                      <a href="mailto:reservasi@sakurasushi.id" className="hover:text-[#DC2626] transition-colors">
                        reservasi@sakurasushi.id
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-white rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-[#DC2626]/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#DC2626]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1F2937]">Jam Operasional</h3>
                    <div className="text-[#1F2937]/70 mt-1 space-y-1">
                      <p><span className="font-medium">Senin - Jumat:</span> 11:00 - 22:00</p>
                      <p><span className="font-medium">Sabtu - Minggu:</span> 10:00 - 23:00</p>
                      <p className="text-sm text-[#DC2626]">Last order 30 menit sebelum tutup</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-8">
                <h3 className="font-semibold text-[#1F2937] mb-4">Ikuti Kami</h3>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com/sakurasushi.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-[#DC2626] text-white flex items-center justify-center hover:bg-[#b91c1c] transition-colors"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a
                    href="https://facebook.com/sakurasushi.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-[#DC2626] text-white flex items-center justify-center hover:bg-[#b91c1c] transition-colors"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-6 md:p-8">
                <h2 className="text-2xl font-bold text-[#1F2937] font-serif mb-6">
                  Kirim Pesan
                </h2>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1F2937]">Pesan Terkirim!</h3>
                    <p className="text-[#1F2937]/70 mt-2">
                      Terima kasih telah menghubungi kami. Kami akan merespons dalam 1x24 jam.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-[#1F2937] mb-2">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0]"
                        placeholder="Nama Anda"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#1F2937] mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0]"
                        placeholder="email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#1F2937] mb-2">
                        Subjek *
                      </label>
                      <select
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0]"
                      >
                        <option value="">Pilih subjek</option>
                        <option value="reservasi">Pertanyaan Reservasi</option>
                        <option value="menu">Pertanyaan Menu</option>
                        <option value="event">Private Event / Catering</option>
                        <option value="kerjasama">Kerjasama Bisnis</option>
                        <option value="feedback">Feedback / Saran</option>
                        <option value="lainnya">Lainnya</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#1F2937] mb-2">
                        Pesan *
                      </label>
                      <textarea
                        rows={5}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 border border-[#DC2626]/20 rounded-xl focus:outline-none focus:border-[#DC2626] bg-[#FFFBF0] resize-none"
                        placeholder="Tulis pesan Anda..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#DC2626] text-white py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Kirim Pesan
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">地図</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">
              Lokasi Kami
            </h2>
          </motion.div>

          <div className="aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden bg-gradient-to-br from-[#DC2626]/10 to-[#FFB7C5]/20 flex items-center justify-center">
            <div className="text-center">
              <span className="text-8xl">📍</span>
              <p className="text-[#1F2937] font-serif mt-4 text-xl">
                Jl. Jenderal Sudirman No. 123
              </p>
              <p className="text-[#1F2937]/70">Jakarta Selatan, 12190</p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 bg-[#DC2626] text-white px-6 py-3 rounded-full font-medium hover:bg-[#b91c1c] transition-all"
              >
                Buka di Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[#FFFBF0]">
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
            {[
              {
                q: "Apakah perlu reservasi?",
                a: "Sangat disarankan, terutama untuk weekend dan malam hari. Untuk Omakase dan Tatami Room, reservasi wajib minimal H-1."
              },
              {
                q: "Apakah ada vegetarian options?",
                a: "Ya, kami menyediakan beberapa pilihan vegetarian seperti vegetable rolls dan appetizer berbasis sayuran. Silakan informasikan saat reservasi."
              },
              {
                q: "Berapa lama waktu makan rata-rata?",
                a: "Untuk regular dining sekitar 60-90 menit. Untuk Omakase, waktu yang dibutuhkan sekitar 90-120 menit tergantung paket."
              },
              {
                q: "Apakah bisa private event?",
                a: "Ya, Tatami Room kami dapat menampung hingga 12 orang untuk private event. Hubungi kami untuk paket khusus."
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl"
              >
                <h3 className="font-bold text-[#1F2937]">{faq.q}</h3>
                <p className="text-[#1F2937]/70 mt-2">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
