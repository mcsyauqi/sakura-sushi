"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, Star, ArrowRight, ChefHat, Clock, Users, Fish, Sparkles, Calendar, Award, Quote } from "lucide-react";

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

const seasonalIngredients = [
  {
    season: "Musim Semi (Mar-Mei)",
    icon: "🌸",
    ingredients: ["Tai (Sea Bream)", "Hotaru Ika (Firefly Squid)", "Sakura Ebi", "Takenoko (Bamboo Shoot)"],
    highlight: "Sakura Masu"
  },
  {
    season: "Musim Panas (Jun-Ags)",
    icon: "☀️",
    ingredients: ["Aji (Horse Mackerel)", "Uni (Sea Urchin)", "Anago (Conger Eel)", "Suzuki (Sea Bass)"],
    highlight: "Ayu (Sweet Fish)"
  },
  {
    season: "Musim Gugur (Sep-Nov)",
    icon: "🍂",
    ingredients: ["Sanma (Pacific Saury)", "Matsutake", "Kinmedai (Splendid Alfonsino)", "Katsuo (Bonito)"],
    highlight: "Sake (Salmon)"
  },
  {
    season: "Musim Dingin (Des-Feb)",
    icon: "❄️",
    ingredients: ["Hirame (Flounder)", "Buri (Yellowtail)", "Fugu (Pufferfish)", "Tara (Cod)"],
    highlight: "Toro (Fatty Tuna)"
  },
];

const omakaseJourney = [
  {
    step: 1,
    title: "Sambutan",
    description: "Oshibori hangat dan ocha atau sake pembuka untuk memulai pengalaman",
    icon: "🍵",
  },
  {
    step: 2,
    title: "Pengenalan Chef",
    description: "Chef Tanaka akan memperkenalkan menu hari ini dan bahan-bahan pilihan",
    icon: "👨‍🍳",
  },
  {
    step: 3,
    title: "Sakizuke",
    description: "Appetizer pembuka yang menggugah selera dengan sentuhan musiman",
    icon: "🥢",
  },
  {
    step: 4,
    title: "Otsukuri",
    description: "Sashimi premium dengan presentasi yang memukau",
    icon: "🐟",
  },
  {
    step: 5,
    title: "Nigiri Parade",
    description: "Sushi nigiri satu per satu, langsung dari tangan chef ke piring Anda",
    icon: "🍣",
  },
  {
    step: 6,
    title: "Hot Course",
    description: "Hidangan hangat untuk menyeimbangkan palate",
    icon: "🔥",
  },
  {
    step: 7,
    title: "Shokuji",
    description: "Miso soup dan nasi untuk mengakhiri hidangan utama",
    icon: "🍚",
  },
  {
    step: 8,
    title: "Mizumono",
    description: "Dessert penutup yang menyegarkan dan membekas di ingatan",
    icon: "🍡",
  },
];

const premiumIngredients = [
  {
    name: "Otoro",
    japanese: "大トロ",
    description: "Bagian paling berlemak dari tuna, lumer di mulut dengan rasa kaya",
    origin: "Tsukiji Market, Tokyo",
    emoji: "🍣",
  },
  {
    name: "Uni",
    japanese: "雲丹",
    description: "Sea urchin berkualitas premium dengan tekstur creamy dan rasa manis laut",
    origin: "Hokkaido, Japan",
    emoji: "🦔",
  },
  {
    name: "A5 Wagyu",
    japanese: "A5和牛",
    description: "Daging sapi tertinggi grade dengan marbling sempurna",
    origin: "Kagoshima Prefecture",
    emoji: "🥩",
  },
  {
    name: "Ikura",
    japanese: "いくら",
    description: "Telur salmon dengan tekstur pop yang meledak di mulut",
    origin: "Hokkaido, Japan",
    emoji: "🔴",
  },
  {
    name: "Ebi",
    japanese: "海老",
    description: "Udang sweet shrimp segar dengan tekstur kenyal manis",
    origin: "Toyama Bay",
    emoji: "🦐",
  },
  {
    name: "Hotate",
    japanese: "帆立",
    description: "Scallop Hokkaido dengan rasa manis natural yang lembut",
    origin: "Hokkaido, Japan",
    emoji: "🐚",
  },
];

const testimonials = [
  {
    name: "Budi Wijaya",
    title: "Food Critic",
    content: "Omakase di Sakura Sushi adalah pengalaman kuliner terbaik yang pernah saya rasakan di Jakarta. Chef Tanaka benar-benar master dalam seni sushi!",
    rating: 5,
    avatar: "B",
  },
  {
    name: "Jessica Tanoto",
    title: "Lifestyle Blogger",
    content: "Setiap course adalah karya seni. Presentasinya cantik, rasanya luar biasa, dan pelayanannya impeccable. Worth every penny!",
    rating: 5,
    avatar: "J",
  },
  {
    name: "Michael Chen",
    title: "Executive Director",
    content: "Sudah 10+ kali omakase di sini dan selalu ada surprise baru. Chef Tanaka selalu ingat preferensi saya. True omotenashi!",
    rating: 5,
    avatar: "M",
  },
  {
    name: "Dr. Sarah Lim",
    title: "Surgeon",
    content: "Tempat favorit untuk merayakan special occasion. Suasana intimate, makanan exceptional. Highly recommend the 15-course!",
    rating: 5,
    avatar: "S",
  },
];

const faqs = [
  {
    question: "Apa perbedaan omakase dengan memesan dari menu biasa?",
    answer: "Omakase adalah pengalaman di mana chef memilihkan hidangan terbaik untuk Anda berdasarkan bahan premium yang tersedia hari itu. Anda duduk di sushi counter dan menikmati hidangan yang disajikan langsung oleh chef, berbeda dengan makan dari menu biasa."
  },
  {
    question: "Apakah saya bisa request tidak makan bahan tertentu?",
    answer: "Tentu! Saat reservasi, silakan informasikan alergi atau bahan yang tidak Anda sukai. Chef akan menyesuaikan menu omakase Anda tanpa mengurangi kualitas pengalaman."
  },
  {
    question: "Berapa lama waktu yang dibutuhkan untuk omakase?",
    answer: "Omakase 8-course sekitar 60 menit, 12-course sekitar 90 menit, dan 15-course sekitar 120 menit. Kami tidak terburu-buru agar Anda dapat menikmati setiap hidangan dengan sempurna."
  },
  {
    question: "Apakah perlu reservasi untuk omakase?",
    answer: "Ya, reservasi wajib minimal H-1 untuk memastikan ketersediaan tempat dan bahan premium. Sushi counter hanya memiliki 8 seats yang sangat terbatas."
  },
  {
    question: "Apakah ada dress code untuk omakase?",
    answer: "Kami merekomendasikan smart casual. Hindari pakaian terlalu santai seperti sandal jepit atau kaos oblong untuk menghargai pengalaman dining yang formal."
  },
  {
    question: "Bolehkah membawa anak-anak?",
    answer: "Untuk omakase, kami merekomendasikan tamu berusia 12 tahun ke atas karena durasi yang panjang dan menu yang sophisticated. Untuk keluarga dengan anak kecil, kami sarankan area regular dining."
  },
];

const galleryItems = [
  { emoji: "🍣", title: "Otoro Nigiri" },
  { emoji: "🐟", title: "Salmon Sashimi" },
  { emoji: "🦐", title: "Sweet Shrimp" },
  { emoji: "🥢", title: "Seasonal Appetizer" },
  { emoji: "🍡", title: "Matcha Dessert" },
  { emoji: "🍶", title: "Sake Pairing" },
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
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <ChefHat className="w-5 h-5 text-[#F59E0B]" />
                <span>25+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <Fish className="w-5 h-5 text-[#F59E0B]" />
                <span>Fresh from Tsukiji</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <Users className="w-5 h-5 text-[#F59E0B]" />
                <span>Only 8 Seats</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-[#DC2626] text-white py-6">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-3xl md:text-4xl font-bold">2000+</p>
              <p className="text-white/80 text-sm">Happy Guests</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold">8-15</p>
              <p className="text-white/80 text-sm">Courses Available</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold">3x</p>
              <p className="text-white/80 text-sm">Weekly Fish Import</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold">4.9</p>
              <p className="text-white/80 text-sm">Average Rating</p>
            </div>
          </div>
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
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-[#DC2626]/10">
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
                  className={`bg-white p-4 rounded-xl border border-[#DC2626]/10 hover:border-[#DC2626]/30 transition-all ${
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

      {/* The Omakase Philosophy */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">哲学</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Filosofi Omakase
            </h2>
            <p className="text-[#1F2937]/70 mt-4 max-w-2xl mx-auto">
              Tiga prinsip utama yang mendasari setiap pengalaman omakase kami
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#FFFBF0] p-8 rounded-2xl text-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#DC2626]/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🎎</span>
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-3">Omotenashi</h3>
              <p className="text-[#1F2937]/60 text-lg mb-4 italic">&ldquo;おもてなし&rdquo;</p>
              <p className="text-[#1F2937]/70">
                Keramahtamahan Jepang yang tulus. Mengantisipasi kebutuhan tamu sebelum mereka memintanya.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#FFFBF0] p-8 rounded-2xl text-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#DC2626]/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">✨</span>
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-3">Kodawari</h3>
              <p className="text-[#1F2937]/60 text-lg mb-4 italic">&ldquo;こだわり&rdquo;</p>
              <p className="text-[#1F2937]/70">
                Obsesi terhadap kesempurnaan dalam setiap detail. Tidak ada kompromi untuk kualitas.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#FFFBF0] p-8 rounded-2xl text-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#DC2626]/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🌊</span>
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-3">Shun</h3>
              <p className="text-[#1F2937]/60 text-lg mb-4 italic">&ldquo;旬&rdquo;</p>
              <p className="text-[#1F2937]/70">
                Menghargai bahan di puncak musimnya. Setiap hidangan mencerminkan yang terbaik dari alam.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Omakase Journey */}
      <section className="py-20 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">旅</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Perjalanan Omakase Anda
            </h2>
            <p className="text-[#1F2937]/70 mt-4 max-w-2xl mx-auto">
              Setiap sesi omakase adalah perjalanan kuliner yang dirancang dengan cermat
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#DC2626]/20 hidden md:block" />

            <div className="space-y-8">
              {omakaseJourney.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className={`bg-white p-6 rounded-2xl inline-block ${index % 2 === 0 ? "md:ml-auto" : "md:mr-auto"}`}>
                      <span className="text-4xl">{item.icon}</span>
                      <h3 className="text-lg font-bold text-[#1F2937] font-serif mt-3">
                        Step {item.step}: {item.title}
                      </h3>
                      <p className="text-[#1F2937]/70 mt-2">{item.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-12 h-12 rounded-full bg-[#DC2626] text-white items-center justify-center font-bold flex-shrink-0 z-10">
                    {item.step}
                  </div>
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Premium Ingredients */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">素材</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Bahan Premium Kami
            </h2>
            <p className="text-[#1F2937]/70 mt-4 max-w-2xl mx-auto">
              Import langsung dari pasar ikan terbaik Jepang, 3x seminggu via udara
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {premiumIngredients.map((ingredient, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#FFFBF0] p-6 rounded-2xl border border-[#DC2626]/10 hover:border-[#DC2626]/30 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-5xl group-hover:scale-110 transition-transform">{ingredient.emoji}</span>
                  <span className="text-2xl font-serif text-[#DC2626]/30">{ingredient.japanese}</span>
                </div>
                <h3 className="text-xl font-bold text-[#1F2937] font-serif">{ingredient.name}</h3>
                <p className="text-[#1F2937]/70 mt-2 text-sm">{ingredient.description}</p>
                <div className="mt-4 pt-4 border-t border-[#DC2626]/10">
                  <p className="text-xs text-[#DC2626]">📍 {ingredient.origin}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Menu */}
      <section className="py-20 bg-[#1F2937] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#F59E0B]">季節</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 font-serif">
              Menu Musiman
            </h2>
            <p className="text-white/70 mt-4 max-w-2xl mx-auto">
              Omakase kami berubah sesuai musim, menghadirkan bahan terbaik sepanjang tahun
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {seasonalIngredients.map((season, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-[#F59E0B]/30 transition-all"
              >
                <span className="text-4xl">{season.icon}</span>
                <h3 className="text-lg font-bold mt-3 font-serif">{season.season}</h3>
                <div className="mt-4 space-y-2">
                  {season.ingredients.map((ing, i) => (
                    <p key={i} className="text-white/70 text-sm">• {ing}</p>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="text-[#F59E0B] text-sm">
                    <Sparkles className="w-4 h-4 inline mr-1" />
                    Highlight: {season.highlight}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-[#FFFBF0]">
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
            <p className="text-[#1F2937]/70 mt-4 max-w-2xl mx-auto">
              Tiga level omakase untuk berbagai kesempatan dan budget
            </p>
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
                    : "bg-white border border-[#DC2626]/10"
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

      {/* Photo Gallery */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">写真</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">
              Galeri Omakase
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {galleryItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="aspect-square bg-gradient-to-br from-[#DC2626]/10 to-[#FFB7C5]/20 rounded-2xl flex flex-col items-center justify-center hover:scale-105 transition-transform cursor-pointer"
              >
                <span className="text-5xl">{item.emoji}</span>
                <p className="text-sm text-[#1F2937]/70 mt-2">{item.title}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/galeri"
              className="inline-flex items-center gap-2 text-[#DC2626] font-medium hover:underline"
            >
              Lihat Galeri Lengkap
              <ArrowRight className="w-4 h-4" />
            </Link>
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

      {/* Testimonials */}
      <section className="py-20 bg-[#1F2937] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#F59E0B]">声</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 font-serif">
              Kata Mereka
            </h2>
            <p className="text-white/70 mt-4">
              Pengalaman tamu-tamu kami
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#DC2626] flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">{testimonial.avatar}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                      ))}
                    </div>
                    <p className="text-white/80 italic mb-4">&ldquo;{testimonial.content}&rdquo;</p>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-white/60 text-sm">{testimonial.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">FAQ</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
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
                className="bg-white p-6 rounded-xl border border-[#DC2626]/10"
              >
                <h3 className="font-bold text-[#1F2937] flex items-start gap-3">
                  <span className="text-[#DC2626]">Q:</span>
                  {faq.question}
                </h3>
                <p className="text-[#1F2937]/70 mt-3 pl-6">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#DC2626] font-medium">予約方法</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mt-2 font-serif">
              Cara Reservasi
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: 1, title: "Pilih Tanggal", desc: "Cek ketersediaan dan pilih tanggal yang diinginkan", icon: Calendar },
              { step: 2, title: "Pilih Paket", desc: "Tentukan paket omakase yang sesuai", icon: Award },
              { step: 3, title: "Isi Form", desc: "Lengkapi data diri dan preferensi Anda", icon: Users },
              { step: 4, title: "Konfirmasi", desc: "Kami akan menghubungi untuk konfirmasi", icon: Check },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#DC2626] text-white flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8" />
                </div>
                <div className="text-[#DC2626] font-bold mb-2">Step {item.step}</div>
                <h3 className="font-bold text-[#1F2937] font-serif text-lg">{item.title}</h3>
                <p className="text-[#1F2937]/70 mt-2 text-sm">{item.desc}</p>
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
              Reservasi Omakase Sekarang
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Kursi terbatas hanya 8 seats per sesi. Reservasi wajib minimal H-1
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
                href="/kontak"
                className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-[#DC2626] transition-all"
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
