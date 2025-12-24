"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, Phone, Mail, User, MessageSquare, Check } from "lucide-react";

const timeSlots = [
  "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"
];

const seatingOptions = [
  { id: "regular", name: "Regular Table", desc: "Meja biasa di area utama", icon: "🪑" },
  { id: "counter", name: "Sushi Counter", desc: "8 seats - duduk depan chef", icon: "🍣" },
  { id: "tatami", name: "Tatami Room", desc: "Private room - min 4 pax", icon: "🏯" },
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
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
          <p className="text-[#1F2937]/70 mb-6">
            Terima kasih, <strong>{formData.name}</strong>. Kami telah menerima reservasi Anda untuk
            tanggal <strong>{formData.date}</strong> pukul <strong>{formData.time}</strong> untuk <strong>{formData.guests} orang</strong>.
          </p>
          <p className="text-[#1F2937]/70 mb-8">
            Konfirmasi akan dikirim ke <strong>{formData.email}</strong>. Kami akan menghubungi Anda jika ada perubahan.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="bg-[#DC2626] text-white px-8 py-3 rounded-full font-medium hover:bg-[#b91c1c] transition-all"
          >
            Buat Reservasi Lain
          </button>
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
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Info */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl p-6 sticky top-28">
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
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <Phone className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-[#1F2937]">Telepon</p>
                        <p className="text-sm text-[#1F2937]/60">(021) 1234-5678</p>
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

                  <div className="mt-8 p-4 bg-[#F59E0B]/10 rounded-xl">
                    <p className="text-sm text-[#1F2937]">
                      <strong>Catatan:</strong> Untuk Omakase dan Tatami Room, reservasi wajib minimal H-1.
                      Pembatalan kurang dari 3 jam akan dikenakan biaya.
                    </p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-2">
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-8">
                  <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-6">
                    Form Reservasi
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

                    {/* Email */}
                    <div className="md:col-span-2">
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
                    <div className="md:col-span-2">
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
                                : "bg-[#FFFBF0] text-[#1F2937] hover:bg-[#DC2626]/10"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Seating */}
                    <div className="md:col-span-2">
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
                                : "bg-[#FFFBF0] hover:bg-[#DC2626]/10"
                            }`}
                          >
                            <span className="text-2xl">{option.icon}</span>
                            <p className={`font-medium mt-2 ${formData.seating === option.id ? "text-white" : "text-[#1F2937]"}`}>
                              {option.name}
                            </p>
                            <p className={`text-sm ${formData.seating === option.id ? "text-white/70" : "text-[#1F2937]/60"}`}>
                              {option.desc}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Occasion */}
                    <div className="md:col-span-2">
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
                        <option value="business">Business Dinner</option>
                        <option value="date">Date Night</option>
                        <option value="other">Lainnya</option>
                      </select>
                    </div>

                    {/* Notes */}
                    <div className="md:col-span-2">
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
                          placeholder="Alergi makanan, permintaan khusus, dll."
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-8 bg-[#DC2626] text-white py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all"
                  >
                    Konfirmasi Reservasi
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
