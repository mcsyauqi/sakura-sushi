"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  { id: "all", name: "Semua", icon: "🍽️" },
  { id: "sushi", name: "Sushi", icon: "🍣" },
  { id: "sashimi", name: "Sashimi", icon: "🐟" },
  { id: "roll", name: "Roll", icon: "🌀" },
  { id: "ramen", name: "Ramen & Udon", icon: "🍜" },
  { id: "appetizer", name: "Appetizer", icon: "🥢" },
  { id: "beverages", name: "Minuman", icon: "🍶" },
];

const menuItems = [
  // Sushi
  { id: 1, name: "Salmon Sushi", category: "sushi", price: "Rp 35.000", pieces: "2 pcs", description: "Fresh Norwegian salmon", image: "🍣" },
  { id: 2, name: "Tuna Sushi", category: "sushi", price: "Rp 40.000", pieces: "2 pcs", description: "Premium bluefin tuna", image: "🍣" },
  { id: 3, name: "Ebi Sushi", category: "sushi", price: "Rp 30.000", pieces: "2 pcs", description: "Sweet shrimp", image: "🦐" },
  { id: 4, name: "Unagi Sushi", category: "sushi", price: "Rp 45.000", pieces: "2 pcs", description: "Grilled freshwater eel", image: "🍣" },
  { id: 5, name: "Tamago Sushi", category: "sushi", price: "Rp 25.000", pieces: "2 pcs", description: "Sweet Japanese omelette", image: "🍣" },

  // Sashimi
  { id: 6, name: "Salmon Sashimi", category: "sashimi", price: "Rp 85.000", pieces: "5 pcs", description: "Fresh Norwegian salmon", image: "🐟" },
  { id: 7, name: "Tuna Sashimi", category: "sashimi", price: "Rp 95.000", pieces: "5 pcs", description: "Premium bluefin tuna", image: "🐟" },
  { id: 8, name: "Hamachi Sashimi", category: "sashimi", price: "Rp 90.000", pieces: "5 pcs", description: "Yellowtail amberjack", image: "🐟" },
  { id: 9, name: "Mixed Sashimi", category: "sashimi", price: "Rp 180.000", pieces: "12 pcs", description: "Assorted premium fish", image: "🐟" },
  { id: 10, name: "Wagyu Tataki", category: "sashimi", price: "Rp 250.000", pieces: "", description: "A5 Wagyu dengan ponzu", image: "🥩" },

  // Roll
  { id: 11, name: "Dragon Roll", category: "roll", price: "Rp 120.000", pieces: "8 pcs", description: "Unagi, avocado, tobiko", image: "🌀" },
  { id: 12, name: "Rainbow Roll", category: "roll", price: "Rp 110.000", pieces: "8 pcs", description: "California roll topped with assorted fish", image: "🌈" },
  { id: 13, name: "Spider Roll", category: "roll", price: "Rp 95.000", pieces: "8 pcs", description: "Soft shell crab, cucumber, avocado", image: "🦀" },
  { id: 14, name: "California Roll", category: "roll", price: "Rp 75.000", pieces: "8 pcs", description: "Crab, avocado, cucumber", image: "🌀" },
  { id: 15, name: "Spicy Tuna Roll", category: "roll", price: "Rp 85.000", pieces: "8 pcs", description: "Spicy tuna, cucumber, sesame", image: "🌶️" },

  // Ramen & Udon
  { id: 16, name: "Ramen Tonkotsu", category: "ramen", price: "Rp 95.000", pieces: "", description: "12-hour pork broth", image: "🍜" },
  { id: 17, name: "Ramen Shoyu", category: "ramen", price: "Rp 85.000", pieces: "", description: "Soy sauce based broth", image: "🍜" },
  { id: 18, name: "Ramen Miso", category: "ramen", price: "Rp 90.000", pieces: "", description: "Fermented soybean broth", image: "🍜" },
  { id: 19, name: "Udon Kitsune", category: "ramen", price: "Rp 75.000", pieces: "", description: "With fried tofu", image: "🍲" },
  { id: 20, name: "Udon Tempura", category: "ramen", price: "Rp 95.000", pieces: "", description: "With assorted tempura", image: "🍲" },

  // Appetizer
  { id: 21, name: "Edamame", category: "appetizer", price: "Rp 35.000", pieces: "", description: "Salted soybean", image: "🫛" },
  { id: 22, name: "Gyoza", category: "appetizer", price: "Rp 45.000", pieces: "5 pcs", description: "Pan-fried dumplings", image: "🥟" },
  { id: 23, name: "Agedashi Tofu", category: "appetizer", price: "Rp 40.000", pieces: "", description: "Deep-fried tofu in dashi broth", image: "🧈" },
  { id: 24, name: "Takoyaki", category: "appetizer", price: "Rp 50.000", pieces: "6 pcs", description: "Octopus balls", image: "🐙" },
  { id: 25, name: "Tempura Moriawase", category: "appetizer", price: "Rp 85.000", pieces: "", description: "Assorted tempura", image: "🍤" },

  // Beverages
  { id: 26, name: "Sake Junmai", category: "beverages", price: "Rp 150.000", pieces: "300ml", description: "Pure rice sake", image: "🍶" },
  { id: 27, name: "Sake Daiginjo", category: "beverages", price: "Rp 250.000", pieces: "300ml", description: "Premium sake", image: "🍶" },
  { id: 28, name: "Japanese Beer", category: "beverages", price: "Rp 65.000", pieces: "", description: "Asahi / Sapporo", image: "🍺" },
  { id: 29, name: "Matcha Latte", category: "beverages", price: "Rp 45.000", pieces: "", description: "Premium Uji matcha", image: "🍵" },
  { id: 30, name: "Ocha", category: "beverages", price: "Rp 25.000", pieces: "", description: "Traditional green tea", image: "🍵" },

  // Special
  { id: 31, name: "Omakase Set", category: "sushi", price: "Rp 450.000", pieces: "12 pcs", description: "Chef's selection", image: "🍱" },
  { id: 32, name: "Chirashi Bowl", category: "sashimi", price: "Rp 180.000", pieces: "", description: "Assorted sashimi on rice", image: "🍚" },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = activeCategory === "all"
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FFFBF0]">
      {/* Hero */}
      <section className="py-20 bg-[#1F2937] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 text-9xl font-serif">品</div>
          <div className="absolute bottom-10 left-10 text-9xl font-serif">書</div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-[#F59E0B]">メニュー</span>
            <h1 className="text-4xl md:text-6xl font-bold mt-2 font-serif">Menu Kami</h1>
            <p className="text-white/70 mt-4 max-w-xl mx-auto">
              Hidangan autentik Jepang dengan bahan-bahan premium import langsung dari Jepang
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white sticky top-20 z-30 border-b border-[#DC2626]/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  activeCategory === category.id
                    ? "bg-[#DC2626] text-white"
                    : "bg-[#FFFBF0] text-[#1F2937] hover:bg-[#DC2626]/10"
                }`}
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-6 rounded-2xl border border-[#DC2626]/10 hover:shadow-xl transition-all duration-300"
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
        </div>
      </section>

      {/* Omakase CTA */}
      <section className="py-16 bg-[#1F2937] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <span className="text-[#F59E0B]">お任せ</span>
              <h2 className="text-3xl font-bold mt-2 font-serif">Ingin Pengalaman Spesial?</h2>
              <p className="text-white/70 mt-2">
                Coba Omakase Experience kami - menu pilihan chef dengan bahan terbaik hari ini
              </p>
            </div>
            <Link
              href="/omakase"
              className="flex items-center gap-2 bg-[#DC2626] text-white px-8 py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all"
            >
              Pelajari Omakase
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
