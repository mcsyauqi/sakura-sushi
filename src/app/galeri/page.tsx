"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Camera, Play, ChevronLeft, ChevronRight, Instagram, ArrowRight } from "lucide-react";
import Link from "next/link";

const categories = [
  { id: "all", name: "Semua", icon: "📷" },
  { id: "food", name: "Makanan", icon: "🍣" },
  { id: "interior", name: "Interior", icon: "🏯" },
  { id: "chef", name: "Chef", icon: "👨‍🍳" },
  { id: "event", name: "Event", icon: "🎉" },
  { id: "behind", name: "Behind the Scenes", icon: "🎬" },
];

const galleryItems = [
  { id: 1, category: "food", title: "Omakase Set Premium", emoji: "🍣", desc: "12 course omakase experience", featured: true },
  { id: 2, category: "food", title: "Dragon Roll", emoji: "🐉", desc: "Signature roll dengan unagi", featured: false },
  { id: 3, category: "interior", title: "Sushi Counter", emoji: "🪑", desc: "8 seats exclusive counter", featured: true },
  { id: 4, category: "food", title: "Salmon Sashimi", emoji: "🐟", desc: "Fresh Norwegian salmon", featured: false },
  { id: 5, category: "chef", title: "Chef Tanaka in Action", emoji: "👨‍🍳", desc: "Preparing omakase", featured: true },
  { id: 6, category: "interior", title: "Tatami Room", emoji: "🏯", desc: "Private dining experience", featured: false },
  { id: 7, category: "food", title: "Wagyu Tataki", emoji: "🥩", desc: "A5 Wagyu dengan ponzu", featured: false },
  { id: 8, category: "event", title: "Private Dining", emoji: "🎉", desc: "Corporate event", featured: false },
  { id: 9, category: "food", title: "Chirashi Bowl", emoji: "🍚", desc: "Assorted sashimi on rice", featured: false },
  { id: 10, category: "interior", title: "Zen Garden View", emoji: "🪷", desc: "Tranquil atmosphere", featured: false },
  { id: 11, category: "chef", title: "Sushi Preparation", emoji: "🔪", desc: "Traditional technique", featured: false },
  { id: 12, category: "food", title: "Sake Collection", emoji: "🍶", desc: "Premium sake selection", featured: false },
  { id: 13, category: "event", title: "Omakase Night", emoji: "🌙", desc: "Special tasting event", featured: false },
  { id: 14, category: "interior", title: "Main Dining Hall", emoji: "🏮", desc: "Japanese minimalist design", featured: false },
  { id: 15, category: "food", title: "Tempura Moriawase", emoji: "🍤", desc: "Assorted tempura", featured: false },
  { id: 16, category: "chef", title: "Knife Skills", emoji: "🗡️", desc: "Master at work", featured: false },
  { id: 17, category: "behind", title: "Morning Prep", emoji: "🌅", desc: "Fresh ingredients arriving", featured: false },
  { id: 18, category: "behind", title: "Rice Preparation", emoji: "🍚", desc: "Perfect sushi rice", featured: false },
  { id: 19, category: "food", title: "Uni Gunkan", emoji: "🦔", desc: "Sea urchin from Hokkaido", featured: true },
  { id: 20, category: "food", title: "Otoro Nigiri", emoji: "🔴", desc: "Fatty tuna premium cut", featured: false },
  { id: 21, category: "interior", title: "Entrance", emoji: "🚪", desc: "Traditional Japanese entrance", featured: false },
  { id: 22, category: "chef", title: "Team Photo", emoji: "👥", desc: "Our dedicated team", featured: false },
  { id: 23, category: "event", title: "Anniversary", emoji: "💕", desc: "Special celebration", featured: false },
  { id: 24, category: "behind", title: "Fish Selection", emoji: "🐠", desc: "Daily fish market visit", featured: false },
];

const featuredImages = [
  { emoji: "🍣", title: "Signature Omakase", desc: "12 course premium experience" },
  { emoji: "🏯", title: "Tatami Private Room", desc: "Exclusive dining for gatherings" },
  { emoji: "👨‍🍳", title: "Chef Tanaka", desc: "25+ years of culinary mastery" },
];

const videoItems = [
  {
    id: 1,
    title: "A Day at Sakura Sushi",
    duration: "3:45",
    description: "Behind the scenes of our daily preparation",
    emoji: "🎬",
  },
  {
    id: 2,
    title: "The Art of Omakase",
    duration: "5:20",
    description: "Experience our signature omakase course",
    emoji: "🍣",
  },
  {
    id: 3,
    title: "Meet Chef Tanaka",
    duration: "4:15",
    description: "The story of our head itamae",
    emoji: "👨‍🍳",
  },
];

const monthlyFeatures = [
  { month: "Desember 2024", title: "Winter Omakase Special", emoji: "❄️", likes: 1245 },
  { month: "November 2024", title: "Autumn Sake Pairing", emoji: "🍂", likes: 987 },
  { month: "Oktober 2024", title: "Chef's New Creation", emoji: "✨", likes: 1543 },
];

const customerPhotos = [
  { name: "@foodie_jkt", emoji: "📸", caption: "Best sushi in Jakarta!" },
  { name: "@sushi_lover", emoji: "🍣", caption: "Omakase perfection" },
  { name: "@jakarta_eats", emoji: "❤️", caption: "Can't stop coming back" },
  { name: "@culinary_explorer", emoji: "🔥", caption: "Mind-blowing flavors" },
  { name: "@dining_diary", emoji: "⭐", caption: "5 stars always!" },
  { name: "@taste_hunter", emoji: "👌", caption: "Worth every penny" },
];

export default function GaleriPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState<typeof galleryItems[0] | null>(null);
  const [currentFeaturedIndex, setCurrentFeaturedIndex] = useState(0);

  const filteredItems = activeCategory === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const nextFeatured = () => {
    setCurrentFeaturedIndex((prev) => (prev + 1) % featuredImages.length);
  };

  const prevFeatured = () => {
    setCurrentFeaturedIndex((prev) => (prev - 1 + featuredImages.length) % featuredImages.length);
  };

  return (
    <div className="min-h-screen bg-[#FFFBF0]">
      {/* Hero */}
      <section className="py-20 bg-[#1F2937] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 text-9xl font-serif">写</div>
          <div className="absolute bottom-10 left-10 text-9xl font-serif">真</div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-[#F59E0B]">ギャラリー</span>
            <h1 className="text-4xl md:text-6xl font-bold mt-2 font-serif">Galeri</h1>
            <p className="text-white/70 mt-4 max-w-xl mx-auto">
              Jelajahi keindahan kuliner dan suasana Sakura Sushi
            </p>
            <div className="flex justify-center gap-4 mt-8">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <Camera className="w-5 h-5 text-[#F59E0B]" />
                <span>200+ Photos</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <Play className="w-5 h-5 text-[#F59E0B]" />
                <span>10+ Videos</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Slider */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">注目</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">
              Featured
            </h2>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            <div className="aspect-[16/9] bg-gradient-to-br from-[#DC2626]/10 to-[#FFB7C5]/20 rounded-2xl flex items-center justify-center relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFeaturedIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="text-center"
                >
                  <span className="text-[120px] md:text-[180px]">{featuredImages[currentFeaturedIndex].emoji}</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#1F2937] font-serif mt-4">
                    {featuredImages[currentFeaturedIndex].title}
                  </h3>
                  <p className="text-[#1F2937]/70">{featuredImages[currentFeaturedIndex].desc}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              onClick={prevFeatured}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-[#DC2626] hover:text-white transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextFeatured}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-[#DC2626] hover:text-white transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="flex justify-center gap-2 mt-6">
              {featuredImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentFeaturedIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentFeaturedIndex ? "bg-[#DC2626] w-6" : "bg-[#DC2626]/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-[#FFFBF0] sticky top-20 z-30 border-b border-[#DC2626]/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-2 justify-start md:justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all flex items-center gap-2 ${
                  activeCategory === category.id
                    ? "bg-[#DC2626] text-white"
                    : "bg-white text-[#1F2937] hover:bg-[#DC2626]/10 border border-[#DC2626]/10"
                }`}
              >
                <span>{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`aspect-square bg-gradient-to-br from-[#DC2626]/10 to-[#FFB7C5]/20 rounded-2xl cursor-pointer overflow-hidden group relative ${
                  item.featured ? "ring-2 ring-[#F59E0B] ring-offset-2" : ""
                }`}
                onClick={() => setSelectedItem(item)}
              >
                {item.featured && (
                  <div className="absolute top-2 left-2 bg-[#F59E0B] text-white text-xs px-2 py-1 rounded-full z-10">
                    Featured
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl md:text-8xl group-hover:scale-110 transition-transform">
                    {item.emoji}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-bold font-serif">{item.title}</h3>
                    <p className="text-white/70 text-sm">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <span className="text-6xl">🔍</span>
              <p className="text-[#1F2937]/70 mt-4">Tidak ada foto dalam kategori ini</p>
            </div>
          )}
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">動画</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">
              Video
            </h2>
            <p className="text-[#1F2937]/70 mt-2">
              Lihat pengalaman Sakura Sushi dalam bentuk video
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {videoItems.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#FFFBF0] rounded-2xl overflow-hidden border border-[#DC2626]/10 hover:border-[#DC2626]/30 transition-all group cursor-pointer"
              >
                <div className="aspect-video bg-gradient-to-br from-[#1F2937] to-[#DC2626]/30 flex items-center justify-center relative">
                  <span className="text-6xl">{video.emoji}</span>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                      <Play className="w-8 h-8 text-[#DC2626] ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-[#1F2937] font-serif">{video.title}</h3>
                  <p className="text-[#1F2937]/70 text-sm mt-1">{video.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo of the Month */}
      <section className="py-16 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">月間ベスト</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">
              Photo of the Month
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {monthlyFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center border border-[#DC2626]/10"
              >
                <span className="text-6xl">{feature.emoji}</span>
                <p className="text-[#DC2626] text-sm font-medium mt-4">{feature.month}</p>
                <h3 className="font-bold text-[#1F2937] font-serif text-lg mt-1">{feature.title}</h3>
                <div className="flex items-center justify-center gap-1 mt-4 text-[#1F2937]/60">
                  <span>❤️</span>
                  <span className="text-sm">{feature.likes.toLocaleString()} likes</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Photos */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">お客様の写真</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">
              Customer Photos
            </h2>
            <p className="text-[#1F2937]/70 mt-2">
              Foto-foto dari tamu kami yang berbagi pengalaman mereka
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {customerPhotos.map((photo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="aspect-square bg-gradient-to-br from-[#FFB7C5]/20 to-[#DC2626]/10 rounded-2xl flex flex-col items-center justify-center p-4 text-center"
              >
                <span className="text-4xl">{photo.emoji}</span>
                <p className="text-[#DC2626] text-sm font-medium mt-2">{photo.name}</p>
                <p className="text-[#1F2937]/60 text-xs mt-1">&ldquo;{photo.caption}&rdquo;</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour */}
      <section className="py-16 bg-[#1F2937] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#F59E0B]">バーチャルツアー</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 font-serif">
                Virtual Tour
              </h2>
              <p className="text-white/70 mt-4 mb-6">
                Jelajahi interior Sakura Sushi dari rumah Anda. Lihat sushi counter, tatami room,
                dan zen garden kami dalam format 360°.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl">
                  <span className="text-3xl">🪑</span>
                  <div>
                    <p className="font-semibold">Sushi Counter</p>
                    <p className="text-white/60 text-sm">8 seats exclusive experience</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl">
                  <span className="text-3xl">🏯</span>
                  <div>
                    <p className="font-semibold">Tatami Room</p>
                    <p className="text-white/60 text-sm">Private dining for 12 guests</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl">
                  <span className="text-3xl">🪷</span>
                  <div>
                    <p className="font-semibold">Zen Garden</p>
                    <p className="text-white/60 text-sm">Tranquil outdoor view</p>
                  </div>
                </div>
              </div>
              <button className="mt-8 inline-flex items-center gap-2 bg-[#DC2626] text-white px-6 py-3 rounded-full font-medium hover:bg-[#b91c1c] transition-all">
                <Play className="w-5 h-5" />
                Start Virtual Tour
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-[#F59E0B]/20 to-[#DC2626]/20 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <span className="text-[120px]">🏯</span>
                  <p className="text-white/70 mt-4">360° Tour Available</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#F59E0B] text-white p-4 rounded-2xl">
                <p className="font-bold text-xl">360°</p>
                <p className="text-sm">View</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Behind the Scenes */}
      <section className="py-16 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">舞台裏</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">
              Behind the Scenes
            </h2>
            <p className="text-[#1F2937]/70 mt-2">
              Lihat proses di balik layar penyajian hidangan kami
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { time: "05:00", title: "Fish Market", emoji: "🐟", desc: "Seleksi ikan segar terbaik" },
              { time: "08:00", title: "Preparation", emoji: "🔪", desc: "Persiapan bahan-bahan" },
              { time: "10:00", title: "Rice Cooking", emoji: "🍚", desc: "Memasak nasi sushi sempurna" },
              { time: "11:00", title: "Service Ready", emoji: "🍣", desc: "Siap melayani tamu" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center border border-[#DC2626]/10"
              >
                <p className="text-[#DC2626] font-bold text-lg">{item.time}</p>
                <span className="text-5xl block mt-4">{item.emoji}</span>
                <h3 className="font-bold text-[#1F2937] font-serif mt-4">{item.title}</h3>
                <p className="text-[#1F2937]/70 text-sm mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-16 bg-[#DC2626] text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Instagram className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4">
              Follow Kami di Instagram
            </h2>
            <p className="text-white/80 mb-6 max-w-xl mx-auto">
              Tag @sakurasushi.id untuk kesempatan ditampilkan di galeri kami.
              Dapatkan update menu terbaru dan behind the scenes!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://instagram.com/sakurasushi.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#DC2626] px-8 py-4 rounded-full font-medium hover:bg-[#F59E0B] hover:text-white transition-all"
              >
                @sakurasushi.id
                <ArrowRight className="w-5 h-5" />
              </a>
              <div className="flex items-center gap-2 bg-white/10 px-6 py-4 rounded-full">
                <span className="font-bold text-xl">15K+</span>
                <span className="text-white/80">Followers</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#DC2626] font-medium">ダウンロード</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1F2937] mt-2 font-serif mb-6">
              Download Press Kit
            </h2>
            <p className="text-[#1F2937]/70 mb-8 max-w-xl mx-auto">
              Untuk keperluan media dan press, download hi-res images dan brand assets kami
            </p>
            <Link
              href="/kontak"
              className="inline-flex items-center gap-2 bg-[#1F2937] text-white px-8 py-4 rounded-full font-medium hover:bg-[#DC2626] transition-all"
            >
              Request Press Kit
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-[#DC2626] transition-colors"
              onClick={() => setSelectedItem(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-[#FFFBF0] rounded-2xl p-8 max-w-lg w-full text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-[120px]">{selectedItem.emoji}</span>
              <h2 className="text-2xl font-bold text-[#1F2937] font-serif mt-4">
                {selectedItem.title}
              </h2>
              <p className="text-[#1F2937]/70 mt-2">{selectedItem.desc}</p>
              <span className="inline-block mt-4 px-4 py-1 bg-[#DC2626]/10 text-[#DC2626] rounded-full text-sm">
                {categories.find(c => c.id === selectedItem.category)?.name}
              </span>
              {selectedItem.featured && (
                <span className="inline-block ml-2 mt-4 px-4 py-1 bg-[#F59E0B]/10 text-[#F59E0B] rounded-full text-sm">
                  Featured
                </span>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
