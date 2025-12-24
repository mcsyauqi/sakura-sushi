"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Users, Clock, MapPin } from "lucide-react";

const milestones = [
  { year: "1998", event: "Chef Tanaka memulai pelatihan di Tokyo, Jepang" },
  { year: "2005", event: "Bekerja di restoran bintang Michelin di Singapore" },
  { year: "2012", event: "Kembali ke Indonesia dan memulai karir sebagai Head Chef" },
  { year: "2018", event: "Sakura Sushi didirikan di Jakarta" },
  { year: "2020", event: "Mendapat penghargaan Best Japanese Restaurant Jakarta" },
  { year: "2023", event: "Ekspansi menu Omakase premium" },
];

const team = [
  {
    name: "Chef Tanaka Hiroshi",
    role: "Head Itamae",
    experience: "25 tahun",
    specialty: "Edomae Sushi",
    image: "👨‍🍳",
  },
  {
    name: "Chef Yuki Sato",
    role: "Sous Chef",
    experience: "15 tahun",
    specialty: "Kaiseki & Hot Dishes",
    image: "👩‍🍳",
  },
  {
    name: "Kenji Yamamoto",
    role: "Sake Sommelier",
    experience: "12 tahun",
    specialty: "Japanese Beverages",
    image: "🍶",
  },
  {
    name: "Rina Tanaka",
    role: "Pastry Chef",
    experience: "10 tahun",
    specialty: "Japanese Desserts",
    image: "🍡",
  },
];

const values = [
  {
    icon: Award,
    title: "Kualitas Tanpa Kompromi",
    description: "Kami hanya menggunakan bahan-bahan terbaik yang diimpor langsung dari sumbernya",
  },
  {
    icon: Users,
    title: "Pelayanan Prima",
    description: "Setiap tamu adalah kehormatan bagi kami. Omotenashi adalah filosofi kami",
  },
  {
    icon: Clock,
    title: "Tradisi & Inovasi",
    description: "Menghormati teknik tradisional sambil terus berinovasi untuk pengalaman terbaik",
  },
];

export default function TentangPage() {
  return (
    <div className="min-h-screen bg-[#FFFBF0]">
      {/* Hero */}
      <section className="py-20 bg-[#1F2937] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 text-9xl font-serif">私</div>
          <div className="absolute bottom-10 left-10 text-9xl font-serif">達</div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-[#F59E0B]">私たちについて</span>
            <h1 className="text-4xl md:text-6xl font-bold mt-2 font-serif">Tentang Kami</h1>
            <p className="text-white/70 mt-4 max-w-xl mx-auto">
              Perjalanan kami dalam menghadirkan kuliner Jepang autentik di Jakarta
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#DC2626] font-medium">物語</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif mb-6">
                Kisah Kami
              </h2>
              <p className="text-[#1F2937]/70 leading-relaxed mb-6">
                Sakura Sushi lahir dari kecintaan mendalam terhadap kuliner Jepang autentik.
                Didirikan pada tahun 2018 oleh Chef Tanaka Hiroshi, restoran kami hadir untuk
                membawa pengalaman makan Jepang yang sesungguhnya ke Jakarta.
              </p>
              <p className="text-[#1F2937]/70 leading-relaxed mb-6">
                Dengan pengalaman lebih dari 25 tahun di dunia kuliner Jepang, Chef Tanaka
                telah menguasai seni Edomae Sushi - teknik tradisional Tokyo yang menekankan
                kesegaran bahan dan kesederhanaan rasa.
              </p>
              <p className="text-[#1F2937]/70 leading-relaxed">
                Nama &ldquo;Sakura&rdquo; diambil dari bunga sakura yang melambangkan keindahan
                sesaat dan penghargaan terhadap momen. Filosofi ini kami terapkan dalam setiap
                hidangan - disiapkan dengan penuh perhatian untuk dinikmati pada puncak kesempurnaannya.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-[#DC2626]/10 to-[#FFB7C5]/20 flex items-center justify-center">
                <span className="text-[200px]">🌸</span>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#1F2937] text-white p-6 rounded-2xl">
                <p className="font-bold text-3xl text-[#F59E0B]">2018</p>
                <p className="text-sm text-white/70">Tahun Berdiri</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chef Profile */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-[#F59E0B]/10 to-[#DC2626]/10 flex items-center justify-center relative overflow-hidden">
                <span className="text-[200px]">👨‍🍳</span>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1F2937] to-transparent p-8">
                  <h3 className="text-white font-bold text-3xl font-serif">Chef Tanaka Hiroshi</h3>
                  <p className="text-[#F59E0B]">Head Itamae & Founder</p>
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
              <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif mb-6">
                Chef Tanaka Hiroshi
              </h2>
              <p className="text-[#1F2937]/70 leading-relaxed mb-6">
                Lahir dan besar di prefektur Niigata, Jepang, Chef Tanaka memulai
                perjalanan kulinernya sejak usia 18 tahun sebagai apprentice di
                restoran sushi bersejarah di Tokyo.
              </p>
              <p className="text-[#1F2937]/70 leading-relaxed mb-6">
                Selama 7 tahun, beliau mempelajari teknik Edomae Sushi dari para
                master, sebelum melanjutkan karirnya di restoran bintang Michelin
                di Singapore selama hampir satu dekade.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-[#FFFBF0] rounded-xl">
                  <Award className="w-8 h-8 text-[#DC2626]" />
                  <div>
                    <p className="font-semibold text-[#1F2937]">25+ Tahun Pengalaman</p>
                    <p className="text-sm text-[#1F2937]/60">Dalam seni kuliner Jepang</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-[#FFFBF0] rounded-xl">
                  <MapPin className="w-8 h-8 text-[#DC2626]" />
                  <div>
                    <p className="font-semibold text-[#1F2937]">Training di Tokyo & Singapore</p>
                    <p className="text-sm text-[#1F2937]/60">Restoran bintang Michelin</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">歴史</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Perjalanan Kami
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 mb-8"
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-[#DC2626] text-white flex items-center justify-center font-bold">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 h-full bg-[#DC2626]/20 mt-2" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <p className="text-[#1F2937] text-lg">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">チーム</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Tim Kami
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#FFFBF0] rounded-2xl p-6 text-center"
              >
                <div className="w-24 h-24 rounded-full bg-[#DC2626]/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-5xl">{member.image}</span>
                </div>
                <h3 className="text-lg font-bold text-[#1F2937] font-serif">{member.name}</h3>
                <p className="text-[#DC2626] font-medium">{member.role}</p>
                <div className="mt-4 pt-4 border-t border-[#DC2626]/10">
                  <p className="text-sm text-[#1F2937]/60">{member.experience} pengalaman</p>
                  <p className="text-sm text-[#1F2937]/60">{member.specialty}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#1F2937] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#F59E0B]">価値観</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 font-serif">
              Nilai-Nilai Kami
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#DC2626] flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold font-serif mb-3">{value.title}</h3>
                <p className="text-white/70">{value.description}</p>
              </motion.div>
            ))}
          </div>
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
              Rasakan Pengalaman Sakura Sushi
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Kunjungi kami dan nikmati perpaduan sempurna antara tradisi dan inovasi kuliner Jepang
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
