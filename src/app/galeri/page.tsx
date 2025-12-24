"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const categories = [
  { id: "all", name: "Semua" },
  { id: "food", name: "Makanan" },
  { id: "interior", name: "Interior" },
  { id: "chef", name: "Chef" },
  { id: "event", name: "Event" },
];

const galleryItems = [
  { id: 1, category: "food", title: "Omakase Set Premium", emoji: "🍣", desc: "12 course omakase experience" },
  { id: 2, category: "food", title: "Dragon Roll", emoji: "🐉", desc: "Signature roll dengan unagi" },
  { id: 3, category: "interior", title: "Sushi Counter", emoji: "🪑", desc: "8 seats exclusive counter" },
  { id: 4, category: "food", title: "Salmon Sashimi", emoji: "🐟", desc: "Fresh Norwegian salmon" },
  { id: 5, category: "chef", title: "Chef Tanaka in Action", emoji: "👨‍🍳", desc: "Preparing omakase" },
  { id: 6, category: "interior", title: "Tatami Room", emoji: "🏯", desc: "Private dining experience" },
  { id: 7, category: "food", title: "Wagyu Tataki", emoji: "🥩", desc: "A5 Wagyu dengan ponzu" },
  { id: 8, category: "event", title: "Private Dining", emoji: "🎉", desc: "Corporate event" },
  { id: 9, category: "food", title: "Chirashi Bowl", emoji: "🍚", desc: "Assorted sashimi on rice" },
  { id: 10, category: "interior", title: "Zen Garden View", emoji: "🪷", desc: "Tranquil atmosphere" },
  { id: 11, category: "chef", title: "Sushi Preparation", emoji: "🔪", desc: "Traditional technique" },
  { id: 12, category: "food", title: "Sake Collection", emoji: "🍶", desc: "Premium sake selection" },
  { id: 13, category: "event", title: "Omakase Night", emoji: "🌙", desc: "Special tasting event" },
  { id: 14, category: "interior", title: "Main Dining Hall", emoji: "🏮", desc: "Japanese minimalist design" },
  { id: 15, category: "food", title: "Tempura Moriawase", emoji: "🍤", desc: "Assorted tempura" },
  { id: 16, category: "chef", title: "Knife Skills", emoji: "🗡️", desc: "Master at work" },
];

export default function GaleriPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = activeCategory === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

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
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white sticky top-20 z-30 border-b border-[#DC2626]/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-full whitespace-nowrap transition-all ${
                  activeCategory === category.id
                    ? "bg-[#DC2626] text-white"
                    : "bg-[#FFFBF0] text-[#1F2937] hover:bg-[#DC2626]/10"
                }`}
              >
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
                className="aspect-square bg-gradient-to-br from-[#DC2626]/10 to-[#FFB7C5]/20 rounded-2xl cursor-pointer overflow-hidden group relative"
                onClick={() => setSelectedItem(item)}
              >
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instagram CTA */}
      <section className="py-16 bg-[#1F2937] text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-6xl mb-6 block">📸</span>
            <h2 className="text-2xl md:text-3xl font-bold font-serif mb-4">
              Follow Kami di Instagram
            </h2>
            <p className="text-white/70 mb-6">
              Tag @sakurasushi.id untuk kesempatan ditampilkan di galeri kami
            </p>
            <a
              href="https://instagram.com/sakurasushi.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#DC2626] text-white px-8 py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all"
            >
              @sakurasushi.id
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
