"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Users, Clock, MapPin, Star, ChefHat, Fish, Heart, Target, Sparkles, Quote } from "lucide-react";

const milestones = [
  { year: "1998", event: "Chef Tanaka memulai pelatihan di Tokyo, Jepang", icon: "🎓" },
  { year: "2005", event: "Bekerja di restoran bintang Michelin di Singapore", icon: "⭐" },
  { year: "2012", event: "Kembali ke Indonesia dan memulai karir sebagai Head Chef", icon: "👨‍🍳" },
  { year: "2018", event: "Sakura Sushi didirikan di Jakarta", icon: "🌸" },
  { year: "2020", event: "Mendapat penghargaan Best Japanese Restaurant Jakarta", icon: "🏆" },
  { year: "2023", event: "Ekspansi menu Omakase premium", icon: "🍣" },
  { year: "2024", event: "Renovasi interior dengan konsep Zen Garden", icon: "🏯" },
];

const team = [
  {
    name: "Chef Tanaka Hiroshi",
    role: "Head Itamae & Founder",
    experience: "25 tahun",
    specialty: "Edomae Sushi",
    bio: "Lahir di Niigata, Jepang. Menguasai teknik Edomae Sushi tradisional dari para master di Tokyo.",
    image: "👨‍🍳",
    achievements: ["Michelin Star Experience", "25+ Years in Cuisine", "Edomae Master"],
  },
  {
    name: "Chef Yuki Sato",
    role: "Sous Chef",
    experience: "15 tahun",
    specialty: "Kaiseki & Hot Dishes",
    bio: "Ahli dalam kaiseki ryori dan hidangan hangat. Pernah bekerja di restoran kaiseki terkenal di Kyoto.",
    image: "👩‍🍳",
    achievements: ["Kaiseki Specialist", "15+ Years Experience", "Kyoto Trained"],
  },
  {
    name: "Kenji Yamamoto",
    role: "Sake Sommelier",
    experience: "12 tahun",
    specialty: "Japanese Beverages",
    bio: "Sommelier bersertifikasi dengan keahlian dalam pairing sake dan minuman Jepang.",
    image: "🍶",
    achievements: ["Certified Sommelier", "200+ Sake Knowledge", "Pairing Expert"],
  },
  {
    name: "Rina Tanaka",
    role: "Pastry Chef",
    experience: "10 tahun",
    specialty: "Japanese Desserts",
    bio: "Spesialisasi dalam wagashi dan dessert Jepang modern dengan sentuhan kontemporer.",
    image: "🍡",
    achievements: ["Wagashi Master", "Modern Fusion", "Award Winner"],
  },
  {
    name: "Takeshi Nakamura",
    role: "Sushi Chef",
    experience: "18 tahun",
    specialty: "Nigiri & Maki",
    bio: "Spesialis nigiri dan maki dengan teknik yang dipelajari langsung di Tsukiji.",
    image: "🍣",
    achievements: ["Tsukiji Trained", "18+ Years", "Speed & Precision"],
  },
  {
    name: "Aiko Watanabe",
    role: "Restaurant Manager",
    experience: "8 tahun",
    specialty: "Hospitality",
    bio: "Memastikan setiap tamu mendapatkan pengalaman omotenashi yang sempurna.",
    image: "💁‍♀️",
    achievements: ["Service Excellence", "Omotenashi Expert", "Guest Relations"],
  },
];

const values = [
  {
    icon: Award,
    title: "Kualitas Tanpa Kompromi",
    japanese: "品質",
    description: "Kami hanya menggunakan bahan-bahan terbaik yang diimpor langsung dari sumbernya. Tidak ada pengganti untuk kualitas.",
  },
  {
    icon: Users,
    title: "Pelayanan Prima",
    japanese: "奉仕",
    description: "Setiap tamu adalah kehormatan bagi kami. Omotenashi adalah filosofi yang kami terapkan dalam setiap interaksi.",
  },
  {
    icon: Clock,
    title: "Tradisi & Inovasi",
    japanese: "革新",
    description: "Menghormati teknik tradisional sambil terus berinovasi untuk pengalaman kuliner yang lebih baik.",
  },
  {
    icon: Heart,
    title: "Passion & Dedikasi",
    japanese: "情熱",
    description: "Setiap hidangan dibuat dengan cinta dan dedikasi tinggi. Passion adalah bahan rahasia kami.",
  },
];

const stats = [
  { number: "7+", label: "Tahun Pengalaman", icon: "📅" },
  { number: "50,000+", label: "Tamu Bahagia", icon: "😊" },
  { number: "15+", label: "Chef Profesional", icon: "👨‍🍳" },
  { number: "100+", label: "Menu Items", icon: "🍣" },
  { number: "4.9", label: "Rating Rata-rata", icon: "⭐" },
  { number: "30+", label: "Penghargaan", icon: "🏆" },
];

const awards = [
  { year: "2024", title: "Best Omakase Experience Jakarta", organization: "Jakarta Dining Awards" },
  { year: "2023", title: "Top 10 Japanese Restaurant Indonesia", organization: "Indonesia Culinary Guide" },
  { year: "2023", title: "Excellence in Service", organization: "TripAdvisor Travelers' Choice" },
  { year: "2022", title: "Best Japanese Restaurant", organization: "Now Jakarta Awards" },
  { year: "2021", title: "Fine Dining Excellence", organization: "Jakarta Post Lifestyle" },
  { year: "2020", title: "Best New Restaurant", organization: "Time Out Jakarta" },
];

const ingredients = [
  {
    name: "Ikan & Seafood",
    source: "Tsukiji Market, Tokyo",
    description: "Import 3x seminggu via udara untuk menjaga kesegaran optimal",
    emoji: "🐟",
  },
  {
    name: "Beras Sushi",
    source: "Niigata Prefecture, Japan",
    description: "Koshihikari premium dengan tekstur dan rasa yang sempurna",
    emoji: "🍚",
  },
  {
    name: "Wagyu Beef",
    source: "Kagoshima Prefecture",
    description: "A5 grade dengan marbling score tertinggi",
    emoji: "🥩",
  },
  {
    name: "Wasabi",
    source: "Shizuoka Prefecture",
    description: "Fresh wasabi asli, bukan wasabi pasta",
    emoji: "🌿",
  },
  {
    name: "Sake & Minuman",
    source: "Berbagai Prefecture di Jepang",
    description: "Koleksi 50+ jenis sake dari brewery terbaik",
    emoji: "🍶",
  },
  {
    name: "Nori & Rumput Laut",
    source: "Ariake Sea, Kyushu",
    description: "Kualitas premium dengan rasa umami yang kuat",
    emoji: "🌊",
  },
];

const interiorFeatures = [
  {
    title: "Sushi Counter",
    description: "8 kursi eksklusif untuk pengalaman omakase langsung dari chef",
    emoji: "🪑",
  },
  {
    title: "Tatami Room",
    description: "Ruang privat bergaya tradisional untuk gathering hingga 12 orang",
    emoji: "🏯",
  },
  {
    title: "Main Dining",
    description: "Area utama dengan suasana modern-Japanese yang elegan",
    emoji: "🍽️",
  },
  {
    title: "Zen Garden View",
    description: "Taman mini bergaya Jepang untuk suasana yang menenangkan",
    emoji: "🪷",
  },
];

const pressLogos = [
  "Jakarta Post", "Now Jakarta", "Time Out", "TripAdvisor", "CNN Indonesia", "Kompas Lifestyle"
];

const testimonials = [
  {
    content: "Chef Tanaka adalah salah satu sushi chef terbaik di Jakarta. Tekniknya impeccable dan passion-nya terasa di setiap hidangan.",
    author: "Food & Wine Magazine Indonesia",
    avatar: "F",
  },
  {
    content: "Sakura Sushi berhasil membawa pengalaman dining Jepang autentik ke Jakarta. Highly recommended untuk special occasions.",
    author: "Jakarta Post Lifestyle",
    avatar: "J",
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

      {/* Stats Banner */}
      <section className="bg-[#DC2626] text-white py-8">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <span className="text-2xl">{stat.icon}</span>
                <p className="text-2xl md:text-3xl font-bold mt-1">{stat.number}</p>
                <p className="text-white/80 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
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
              <p className="text-[#1F2937]/70 leading-relaxed mb-6">
                Nama &ldquo;Sakura&rdquo; diambil dari bunga sakura yang melambangkan keindahan
                sesaat dan penghargaan terhadap momen. Filosofi ini kami terapkan dalam setiap
                hidangan - disiapkan dengan penuh perhatian untuk dinikmati pada puncak kesempurnaannya.
              </p>
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-[#DC2626]/10">
                <span className="text-4xl">🎯</span>
                <div>
                  <p className="font-semibold text-[#1F2937]">Misi Kami</p>
                  <p className="text-[#1F2937]/60 text-sm">Menghadirkan pengalaman kuliner Jepang autentik terbaik di Indonesia</p>
                </div>
              </div>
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
              <div className="absolute -top-6 -right-6 bg-[#DC2626] text-white p-4 rounded-2xl">
                <p className="font-bold text-xl">25+</p>
                <p className="text-sm text-white/70">Years Exp.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">ビジョン</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Visi & Misi
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#FFFBF0] p-8 rounded-2xl border border-[#DC2626]/10"
            >
              <div className="w-16 h-16 rounded-full bg-[#DC2626] flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#1F2937] font-serif mb-4">Visi</h3>
              <p className="text-[#1F2937]/70 leading-relaxed">
                Menjadi restoran Jepang terdepan di Indonesia yang dikenal akan kualitas,
                autentisitas, dan pengalaman dining yang tak terlupakan. Kami bermimpi untuk
                menjadi jembatan budaya kuliner antara Jepang dan Indonesia.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#FFFBF0] p-8 rounded-2xl border border-[#DC2626]/10"
            >
              <div className="w-16 h-16 rounded-full bg-[#F59E0B] flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#1F2937] font-serif mb-4">Misi</h3>
              <ul className="text-[#1F2937]/70 space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-[#DC2626]">•</span>
                  Menyajikan hidangan Jepang dengan bahan premium berkualitas tinggi
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#DC2626]">•</span>
                  Memberikan pelayanan omotenashi yang tulus kepada setiap tamu
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#DC2626]">•</span>
                  Melestarikan tradisi kuliner Jepang sambil berinovasi
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#DC2626]">•</span>
                  Menciptakan pengalaman dining yang memorable
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chef Profile */}
      <section className="py-20 bg-[#FFFBF0]">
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
              <p className="text-[#1F2937]/70 leading-relaxed mb-6">
                Pada tahun 2018, Chef Tanaka memutuskan untuk mewujudkan mimpinya
                dengan membuka Sakura Sushi di Jakarta, membawa seluruh ilmu dan
                pengalamannya untuk menghadirkan sushi autentik terbaik.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-white rounded-xl">
                  <Award className="w-8 h-8 text-[#DC2626]" />
                  <div>
                    <p className="font-semibold text-[#1F2937]">25+ Tahun Pengalaman</p>
                    <p className="text-sm text-[#1F2937]/60">Dalam seni kuliner Jepang</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-white rounded-xl">
                  <MapPin className="w-8 h-8 text-[#DC2626]" />
                  <div>
                    <p className="font-semibold text-[#1F2937]">Training di Tokyo & Singapore</p>
                    <p className="text-sm text-[#1F2937]/60">Restoran bintang Michelin</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-white rounded-xl">
                  <ChefHat className="w-8 h-8 text-[#DC2626]" />
                  <div>
                    <p className="font-semibold text-[#1F2937]">Edomae Sushi Master</p>
                    <p className="text-sm text-[#1F2937]/60">Teknik tradisional Tokyo</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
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
                  <div className="w-16 h-16 rounded-full bg-[#DC2626] text-white flex items-center justify-center font-bold text-sm">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 h-full bg-[#DC2626]/20 mt-2" />
                  )}
                </div>
                <div className="flex-1 pb-8 bg-[#FFFBF0] p-4 rounded-xl border border-[#DC2626]/10">
                  <span className="text-2xl">{milestone.icon}</span>
                  <p className="text-[#1F2937] text-lg mt-2">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-[#FFFBF0]">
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
            <p className="text-[#1F2937]/70 mt-4 max-w-2xl mx-auto">
              Para profesional berdedikasi yang menghadirkan pengalaman terbaik
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-24 h-24 rounded-full bg-[#DC2626]/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-5xl">{member.image}</span>
                </div>
                <h3 className="text-lg font-bold text-[#1F2937] font-serif">{member.name}</h3>
                <p className="text-[#DC2626] font-medium">{member.role}</p>
                <p className="text-[#1F2937]/60 text-sm mt-2">{member.bio}</p>
                <div className="mt-4 pt-4 border-t border-[#DC2626]/10">
                  <p className="text-sm text-[#1F2937]/60">{member.experience} pengalaman</p>
                  <p className="text-sm text-[#DC2626] font-medium">{member.specialty}</p>
                </div>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {member.achievements.map((achievement, i) => (
                    <span key={i} className="text-xs bg-[#FFFBF0] text-[#1F2937]/70 px-2 py-1 rounded-full">
                      {achievement}
                    </span>
                  ))}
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

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#DC2626] flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <p className="text-[#F59E0B] text-2xl font-serif mb-2">{value.japanese}</p>
                <h3 className="text-xl font-bold font-serif mb-3">{value.title}</h3>
                <p className="text-white/70 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients Sourcing */}
      <section className="py-20 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">素材</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Sumber Bahan Premium
            </h2>
            <p className="text-[#1F2937]/70 mt-4 max-w-2xl mx-auto">
              Kami hanya menggunakan bahan terbaik yang diimpor langsung dari Jepang
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ingredients.map((ingredient, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl border border-[#DC2626]/10 hover:border-[#DC2626]/30 transition-all"
              >
                <span className="text-4xl">{ingredient.emoji}</span>
                <h3 className="text-lg font-bold text-[#1F2937] font-serif mt-3">{ingredient.name}</h3>
                <p className="text-[#DC2626] text-sm font-medium mt-1">📍 {ingredient.source}</p>
                <p className="text-[#1F2937]/70 text-sm mt-3">{ingredient.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interior */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">内装</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Interior Kami
            </h2>
            <p className="text-[#1F2937]/70 mt-4 max-w-2xl mx-auto">
              Suasana yang dirancang untuk pengalaman dining Jepang yang autentik
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {interiorFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="aspect-square bg-gradient-to-br from-[#DC2626]/10 to-[#FFB7C5]/20 rounded-2xl flex flex-col items-center justify-center p-6 text-center hover:scale-105 transition-transform"
              >
                <span className="text-5xl">{feature.emoji}</span>
                <h3 className="text-lg font-bold text-[#1F2937] font-serif mt-4">{feature.title}</h3>
                <p className="text-[#1F2937]/70 text-sm mt-2">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">受賞</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Penghargaan
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl border border-[#DC2626]/10 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#F59E0B]/20 flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="text-[#DC2626] font-bold">{award.year}</p>
                  <h3 className="text-[#1F2937] font-semibold mt-1">{award.title}</h3>
                  <p className="text-[#1F2937]/60 text-sm mt-1">{award.organization}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Mentions */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">メディア</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1F2937] mt-2 font-serif">
              As Featured In
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-8">
            {pressLogos.map((logo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="px-6 py-3 bg-[#FFFBF0] rounded-lg text-[#1F2937]/50 font-semibold"
              >
                {logo}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#1F2937] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#F59E0B]">声</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 font-serif">
              Kata Media
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10"
              >
                <Quote className="w-10 h-10 text-[#F59E0B] mb-4" />
                <p className="text-white/80 italic leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>
                <div className="flex items-center gap-3 mt-6">
                  <div className="w-10 h-10 rounded-full bg-[#DC2626] flex items-center justify-center">
                    <span className="text-white font-bold">{testimonial.avatar}</span>
                  </div>
                  <p className="text-[#F59E0B] font-medium">{testimonial.author}</p>
                </div>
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
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/reservasi"
                className="inline-flex items-center gap-2 bg-white text-[#DC2626] px-8 py-4 rounded-full font-medium hover:bg-[#F59E0B] hover:text-white transition-all"
              >
                Reservasi Sekarang
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-[#DC2626] transition-all"
              >
                Lihat Menu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
