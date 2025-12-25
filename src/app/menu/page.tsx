"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star, Leaf, Fish, Flame, Clock, Info } from "lucide-react";

const categories = [
  { id: "all", name: "Semua", icon: "🍽️" },
  { id: "sushi", name: "Sushi", icon: "🍣" },
  { id: "sashimi", name: "Sashimi", icon: "🐟" },
  { id: "roll", name: "Roll", icon: "🌀" },
  { id: "donburi", name: "Donburi", icon: "🍚" },
  { id: "ramen", name: "Ramen & Udon", icon: "🍜" },
  { id: "appetizer", name: "Appetizer", icon: "🥢" },
  { id: "dessert", name: "Dessert", icon: "🍡" },
  { id: "beverages", name: "Minuman", icon: "🍶" },
];

const menuItems = [
  // Sushi
  { id: 1, name: "Salmon Sushi", category: "sushi", price: "Rp 35.000", pieces: "2 pcs", description: "Fresh Norwegian salmon dengan nasi sushi premium", image: "🍣", tags: ["popular"] },
  { id: 2, name: "Tuna Sushi", category: "sushi", price: "Rp 40.000", pieces: "2 pcs", description: "Premium bluefin tuna dari Tsukiji Market", image: "🍣", tags: [] },
  { id: 3, name: "Ebi Sushi", category: "sushi", price: "Rp 30.000", pieces: "2 pcs", description: "Sweet shrimp segar dengan wasabi", image: "🦐", tags: [] },
  { id: 4, name: "Unagi Sushi", category: "sushi", price: "Rp 45.000", pieces: "2 pcs", description: "Grilled freshwater eel dengan saus kabayaki", image: "🍣", tags: ["chef-pick"] },
  { id: 5, name: "Tamago Sushi", category: "sushi", price: "Rp 25.000", pieces: "2 pcs", description: "Sweet Japanese omelette tradisional", image: "🍣", tags: ["vegetarian"] },
  { id: 6, name: "Hotate Sushi", category: "sushi", price: "Rp 50.000", pieces: "2 pcs", description: "Japanese scallop segar", image: "🍣", tags: [] },
  { id: 7, name: "Ikura Sushi", category: "sushi", price: "Rp 55.000", pieces: "2 pcs", description: "Salmon roe dengan nori", image: "🍣", tags: [] },
  { id: 8, name: "Uni Sushi", category: "sushi", price: "Rp 85.000", pieces: "2 pcs", description: "Premium sea urchin dari Hokkaido", image: "🍣", tags: ["premium"] },
  { id: 33, name: "Sushi Moriawase", category: "sushi", price: "Rp 185.000", pieces: "10 pcs", description: "Assorted sushi pilihan chef", image: "🍣", tags: ["popular", "chef-pick"] },
  { id: 31, name: "Omakase Set", category: "sushi", price: "Rp 450.000", pieces: "12 pcs", description: "Chef's special selection dengan seasonal fish", image: "🍱", tags: ["premium", "chef-pick"] },

  // Sashimi
  { id: 9, name: "Salmon Sashimi", category: "sashimi", price: "Rp 85.000", pieces: "5 pcs", description: "Fresh Norwegian salmon slice tebal", image: "🐟", tags: ["popular"] },
  { id: 10, name: "Tuna Sashimi", category: "sashimi", price: "Rp 95.000", pieces: "5 pcs", description: "Premium bluefin tuna akami", image: "🐟", tags: [] },
  { id: 11, name: "Otoro Sashimi", category: "sashimi", price: "Rp 250.000", pieces: "5 pcs", description: "Fatty tuna belly, melt in your mouth", image: "🐟", tags: ["premium"] },
  { id: 12, name: "Hamachi Sashimi", category: "sashimi", price: "Rp 90.000", pieces: "5 pcs", description: "Yellowtail amberjack segar", image: "🐟", tags: [] },
  { id: 13, name: "Sake Belly Sashimi", category: "sashimi", price: "Rp 95.000", pieces: "5 pcs", description: "Fatty salmon belly yang lembut", image: "🐟", tags: ["popular"] },
  { id: 14, name: "Mixed Sashimi", category: "sashimi", price: "Rp 180.000", pieces: "12 pcs", description: "Assorted premium fish selection", image: "🐟", tags: ["chef-pick"] },
  { id: 15, name: "Wagyu Tataki", category: "sashimi", price: "Rp 250.000", pieces: "6 pcs", description: "A5 Wagyu beef dengan ponzu sauce", image: "🥩", tags: ["premium", "chef-pick"] },
  { id: 32, name: "Chirashi Bowl", category: "sashimi", price: "Rp 180.000", pieces: "", description: "Assorted sashimi on sushi rice", image: "🍚", tags: ["popular"] },

  // Roll
  { id: 16, name: "Dragon Roll", category: "roll", price: "Rp 120.000", pieces: "8 pcs", description: "Unagi, avocado, tobiko dengan saus spesial", image: "🐉", tags: ["popular", "chef-pick"] },
  { id: 17, name: "Rainbow Roll", category: "roll", price: "Rp 110.000", pieces: "8 pcs", description: "California roll topped with assorted sashimi", image: "🌈", tags: ["popular"] },
  { id: 18, name: "Spider Roll", category: "roll", price: "Rp 95.000", pieces: "8 pcs", description: "Soft shell crab, cucumber, avocado, spicy mayo", image: "🦀", tags: [] },
  { id: 19, name: "California Roll", category: "roll", price: "Rp 75.000", pieces: "8 pcs", description: "Crab stick, avocado, cucumber, tobiko", image: "🌀", tags: [] },
  { id: 20, name: "Spicy Tuna Roll", category: "roll", price: "Rp 85.000", pieces: "8 pcs", description: "Spicy tuna, cucumber, sesame, sriracha", image: "🌶️", tags: ["spicy"] },
  { id: 34, name: "Salmon Skin Roll", category: "roll", price: "Rp 70.000", pieces: "8 pcs", description: "Crispy salmon skin, cucumber, mayo", image: "🌀", tags: [] },
  { id: 35, name: "Volcano Roll", category: "roll", price: "Rp 115.000", pieces: "8 pcs", description: "Spicy seafood mix dengan baked cheese", image: "🌋", tags: ["spicy", "popular"] },
  { id: 36, name: "Philadelphia Roll", category: "roll", price: "Rp 85.000", pieces: "8 pcs", description: "Smoked salmon, cream cheese, cucumber", image: "🌀", tags: [] },

  // Donburi
  { id: 37, name: "Salmon Don", category: "donburi", price: "Rp 125.000", pieces: "", description: "Fresh salmon sashimi over sushi rice", image: "🍚", tags: ["popular"] },
  { id: 38, name: "Unagi Don", category: "donburi", price: "Rp 165.000", pieces: "", description: "Grilled eel dengan kabayaki sauce", image: "🍚", tags: ["chef-pick"] },
  { id: 39, name: "Kaisen Don", category: "donburi", price: "Rp 195.000", pieces: "", description: "Assorted seafood sashimi bowl", image: "🍚", tags: ["premium"] },
  { id: 40, name: "Gyudon", category: "donburi", price: "Rp 85.000", pieces: "", description: "Simmered beef with onion over rice", image: "🍚", tags: [] },
  { id: 41, name: "Katsu Don", category: "donburi", price: "Rp 95.000", pieces: "", description: "Breaded pork cutlet with egg", image: "🍚", tags: [] },

  // Ramen & Udon
  { id: 21, name: "Ramen Tonkotsu", category: "ramen", price: "Rp 95.000", pieces: "", description: "12-hour rich pork bone broth, chashu, ajitama", image: "🍜", tags: ["popular", "chef-pick"] },
  { id: 22, name: "Ramen Shoyu", category: "ramen", price: "Rp 85.000", pieces: "", description: "Soy sauce based clear broth, nori, menma", image: "🍜", tags: [] },
  { id: 23, name: "Ramen Miso", category: "ramen", price: "Rp 90.000", pieces: "", description: "Fermented soybean broth, butter corn", image: "🍜", tags: [] },
  { id: 42, name: "Spicy Tantanmen", category: "ramen", price: "Rp 95.000", pieces: "", description: "Sesame spicy broth, ground pork", image: "🍜", tags: ["spicy"] },
  { id: 24, name: "Udon Kitsune", category: "ramen", price: "Rp 75.000", pieces: "", description: "Hot udon with sweet fried tofu", image: "🍲", tags: ["vegetarian"] },
  { id: 25, name: "Udon Tempura", category: "ramen", price: "Rp 95.000", pieces: "", description: "Udon with assorted tempura", image: "🍲", tags: [] },
  { id: 43, name: "Nabeyaki Udon", category: "ramen", price: "Rp 110.000", pieces: "", description: "Hot pot udon with seafood & vegetables", image: "🍲", tags: [] },

  // Appetizer
  { id: 26, name: "Edamame", category: "appetizer", price: "Rp 35.000", pieces: "", description: "Salted steamed soybean pods", image: "🫛", tags: ["vegetarian"] },
  { id: 27, name: "Gyoza", category: "appetizer", price: "Rp 45.000", pieces: "5 pcs", description: "Pan-fried pork dumplings dengan dipping sauce", image: "🥟", tags: ["popular"] },
  { id: 28, name: "Agedashi Tofu", category: "appetizer", price: "Rp 40.000", pieces: "4 pcs", description: "Deep-fried silken tofu in dashi broth", image: "🧈", tags: ["vegetarian"] },
  { id: 29, name: "Takoyaki", category: "appetizer", price: "Rp 50.000", pieces: "6 pcs", description: "Octopus balls dengan bonito flakes", image: "🐙", tags: ["popular"] },
  { id: 30, name: "Tempura Moriawase", category: "appetizer", price: "Rp 85.000", pieces: "", description: "Assorted shrimp & vegetable tempura", image: "🍤", tags: ["chef-pick"] },
  { id: 44, name: "Soft Shell Crab", category: "appetizer", price: "Rp 95.000", pieces: "1 pc", description: "Deep-fried whole soft shell crab", image: "🦀", tags: [] },
  { id: 45, name: "Salmon Carpaccio", category: "appetizer", price: "Rp 85.000", pieces: "", description: "Thinly sliced salmon with citrus dressing", image: "🐟", tags: [] },
  { id: 46, name: "Beef Tataki", category: "appetizer", price: "Rp 125.000", pieces: "", description: "Seared beef with ponzu & garlic chips", image: "🥩", tags: [] },

  // Dessert
  { id: 47, name: "Matcha Ice Cream", category: "dessert", price: "Rp 35.000", pieces: "2 scoops", description: "Authentic Uji matcha gelato", image: "🍨", tags: ["popular"] },
  { id: 48, name: "Mochi Ice Cream", category: "dessert", price: "Rp 45.000", pieces: "3 pcs", description: "Assorted flavors: matcha, strawberry, vanilla", image: "🍡", tags: [] },
  { id: 49, name: "Dorayaki", category: "dessert", price: "Rp 40.000", pieces: "2 pcs", description: "Pancake sandwich dengan red bean paste", image: "🥞", tags: [] },
  { id: 50, name: "Matcha Tiramisu", category: "dessert", price: "Rp 55.000", pieces: "", description: "Japanese twist on Italian classic", image: "🍰", tags: ["chef-pick"] },
  { id: 51, name: "Black Sesame Pudding", category: "dessert", price: "Rp 45.000", pieces: "", description: "Creamy black sesame custard", image: "🍮", tags: [] },

  // Beverages
  { id: 52, name: "Sake Junmai", category: "beverages", price: "Rp 150.000", pieces: "300ml", description: "Pure rice sake, clean & smooth", image: "🍶", tags: [] },
  { id: 53, name: "Sake Daiginjo", category: "beverages", price: "Rp 250.000", pieces: "300ml", description: "Premium sake, fruity & fragrant", image: "🍶", tags: ["premium"] },
  { id: 54, name: "Sake Nigori", category: "beverages", price: "Rp 180.000", pieces: "300ml", description: "Unfiltered cloudy sake, creamy", image: "🍶", tags: [] },
  { id: 55, name: "Japanese Beer", category: "beverages", price: "Rp 65.000", pieces: "bottle", description: "Asahi Super Dry / Sapporo", image: "🍺", tags: [] },
  { id: 56, name: "Matcha Latte", category: "beverages", price: "Rp 45.000", pieces: "", description: "Premium Uji matcha with milk", image: "🍵", tags: ["popular"] },
  { id: 57, name: "Ocha", category: "beverages", price: "Rp 25.000", pieces: "", description: "Traditional hot green tea", image: "🍵", tags: [] },
  { id: 58, name: "Yuzu Honey", category: "beverages", price: "Rp 45.000", pieces: "", description: "Refreshing citrus with honey", image: "🍋", tags: [] },
  { id: 59, name: "Ramune", category: "beverages", price: "Rp 35.000", pieces: "", description: "Japanese marble soda", image: "🧃", tags: [] },
];

const chefRecommendations = [
  { name: "Omakase Set", emoji: "🍱", reason: "Experience chef's artistry" },
  { name: "Dragon Roll", emoji: "🐉", reason: "Our signature creation" },
  { name: "Wagyu Tataki", emoji: "🥩", reason: "Premium A5 quality" },
  { name: "Ramen Tonkotsu", emoji: "🍜", reason: "12-hour broth perfection" },
];

const setMenus = [
  {
    name: "Lunch Set A",
    price: "Rp 150.000",
    time: "11:00 - 14:00",
    items: ["Appetizer", "8 pcs Sushi", "Miso Soup", "Dessert"],
  },
  {
    name: "Lunch Set B",
    price: "Rp 135.000",
    time: "11:00 - 14:00",
    items: ["Appetizer", "Ramen/Udon", "Rice", "Dessert"],
  },
  {
    name: "Dinner Deluxe",
    price: "Rp 350.000",
    time: "18:00 - 21:00",
    items: ["Appetizer", "Sashimi 5pcs", "Roll 8pcs", "Main Course", "Dessert", "Ocha"],
  },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = activeCategory === "all"
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  const getTagBadge = (tag: string) => {
    switch (tag) {
      case "popular":
        return <span className="bg-[#F59E0B] text-white text-xs px-2 py-0.5 rounded-full">Popular</span>;
      case "chef-pick":
        return <span className="bg-[#DC2626] text-white text-xs px-2 py-0.5 rounded-full">Chef Pick</span>;
      case "premium":
        return <span className="bg-[#1F2937] text-white text-xs px-2 py-0.5 rounded-full">Premium</span>;
      case "spicy":
        return <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1"><Flame className="w-3 h-3" />Spicy</span>;
      case "vegetarian":
        return <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1"><Leaf className="w-3 h-3" />Veg</span>;
      default:
        return null;
    }
  };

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
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-[#F59E0B]">メニュー</span>
            <h1 className="text-4xl md:text-6xl font-bold mt-2 font-serif">Menu Kami</h1>
            <p className="text-white/70 mt-4">
              Lebih dari 50 hidangan autentik Jepang dengan bahan-bahan premium import langsung dari Jepang.
              Setiap hidangan dipersiapkan dengan teknik tradisional oleh chef berpengalaman.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <Fish className="w-5 h-5 text-[#F59E0B]" />
                <span className="text-sm">Bahan Import Segar</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <Star className="w-5 h-5 text-[#F59E0B]" />
                <span className="text-sm">Chef Berpengalaman</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <Leaf className="w-5 h-5 text-[#F59E0B]" />
                <span className="text-sm">Opsi Vegetarian</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Chef Recommendations */}
      <section className="py-12 bg-[#DC2626]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white">
              <p className="text-white/80 text-sm">👨‍🍳 CHEF&apos;S RECOMMENDATIONS</p>
              <p className="font-semibold">Pilihan spesial dari Chef Tanaka</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {chefRecommendations.map((item, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                  <span className="text-2xl">{item.emoji}</span>
                  <div>
                    <p className="text-white text-sm font-medium">{item.name}</p>
                    <p className="text-white/60 text-xs">{item.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 bg-white sticky top-20 z-30 border-b border-[#DC2626]/10 shadow-sm">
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

      {/* Menu Count */}
      <section className="py-4 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <p className="text-[#1F2937]/60 text-sm">
            Menampilkan <span className="font-semibold text-[#DC2626]">{filteredItems.length}</span> menu
            {activeCategory !== "all" && ` dalam kategori ${categories.find(c => c.id === activeCategory)?.name}`}
          </p>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-8 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="bg-white p-6 rounded-2xl border border-[#DC2626]/10 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-5xl group-hover:scale-110 transition-transform">{item.image}</span>
                  <div className="text-right">
                    <span className="bg-[#DC2626] text-white text-sm px-3 py-1 rounded-full font-medium">
                      {item.price}
                    </span>
                    {item.pieces && (
                      <p className="text-[#1F2937]/60 text-xs mt-1">{item.pieces}</p>
                    )}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#1F2937] font-serif mb-2">{item.name}</h3>
                <p className="text-[#1F2937]/60 text-sm mb-3">{item.description}</p>
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {item.tags.map((tag, i) => (
                      <span key={i}>{getTagBadge(tag)}</span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Set Menu Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#DC2626] font-medium">セットメニュー</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif">Set Menu</h2>
            <p className="text-[#1F2937]/60 mt-2">Paket hemat dengan kombinasi menu terbaik</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {setMenus.map((menu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#FFFBF0] rounded-2xl p-6 border border-[#DC2626]/10"
              >
                <div className="flex items-center gap-2 text-[#DC2626] text-sm mb-2">
                  <Clock className="w-4 h-4" />
                  <span>{menu.time}</span>
                </div>
                <h3 className="text-xl font-bold text-[#1F2937] font-serif">{menu.name}</h3>
                <p className="text-2xl font-bold text-[#DC2626] mt-2">{menu.price}</p>
                <ul className="mt-4 space-y-2">
                  {menu.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-[#1F2937]/70 text-sm">
                      <div className="w-1.5 h-1.5 bg-[#DC2626] rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dietary Info */}
      <section className="py-12 bg-[#FFFBF0]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-[#DC2626]/10">
            <div className="flex items-start gap-4">
              <Info className="w-6 h-6 text-[#DC2626] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold text-[#1F2937] font-serif mb-2">Informasi Penting</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-[#1F2937]/70">
                  <div>
                    <p className="flex items-center gap-2 mb-1">
                      <Leaf className="w-4 h-4 text-green-500" />
                      <strong>Vegetarian:</strong> Tersedia pilihan menu vegetarian
                    </p>
                    <p className="flex items-center gap-2 mb-1">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <strong>Spicy:</strong> Tingkat kepedasan dapat disesuaikan
                    </p>
                  </div>
                  <div>
                    <p className="mb-1"><strong>Alergi:</strong> Harap informasikan alergi makanan kepada staff</p>
                    <p><strong>Halal:</strong> Untuk info halal, silakan tanyakan kepada staff kami</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sake Pairing */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#DC2626] font-medium">日本酒</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mt-2 font-serif mb-4">
                Sake Pairing
              </h2>
              <p className="text-[#1F2937]/70 mb-6">
                Lengkapi hidangan Anda dengan sake premium pilihan kami. Sake sommelier kami siap membantu
                Anda memilih sake yang tepat untuk setiap hidangan.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-[#FFFBF0] rounded-xl">
                  <span className="text-3xl">🍶</span>
                  <div>
                    <p className="font-semibold text-[#1F2937]">30+ Pilihan Sake</p>
                    <p className="text-sm text-[#1F2937]/60">Dari berbagai prefektur di Jepang</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-[#FFFBF0] rounded-xl">
                  <span className="text-3xl">🍺</span>
                  <div>
                    <p className="font-semibold text-[#1F2937]">Japanese Beer</p>
                    <p className="text-sm text-[#1F2937]/60">Asahi, Sapporo, Kirin</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-[#FFFBF0] rounded-xl">
                  <span className="text-3xl">🍵</span>
                  <div>
                    <p className="font-semibold text-[#1F2937]">Non-Alcoholic</p>
                    <p className="text-sm text-[#1F2937]/60">Ocha, Matcha, Yuzu, dll</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="aspect-square bg-gradient-to-br from-[#DC2626]/10 to-[#F59E0B]/10 rounded-2xl flex items-center justify-center"
            >
              <div className="text-center">
                <span className="text-[120px]">🍶</span>
                <p className="text-[#1F2937] font-serif text-xl mt-4">Premium Sake Collection</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Omakase CTA */}
      <section className="py-16 bg-[#1F2937] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] font-serif">任</div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-[#F59E0B]">お任せ</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 font-serif mb-4">
                Ingin Pengalaman Spesial?
              </h2>
              <p className="text-white/70 mb-6">
                Coba Omakase Experience kami - menu pilihan chef dengan bahan premium terbaik hari ini.
                Duduk di sushi counter dan saksikan keahlian Chef Tanaka dalam menyiapkan hidangan Anda.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/omakase"
                  className="inline-flex items-center justify-center gap-2 bg-[#DC2626] text-white px-8 py-4 rounded-full font-medium hover:bg-[#b91c1c] transition-all"
                >
                  Pelajari Omakase
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/reservasi"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-[#1F2937] transition-all"
                >
                  Reservasi Sekarang
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-white/10 rounded-2xl p-8 text-center">
                <span className="text-6xl">🍣</span>
                <p className="text-[#F59E0B] font-bold text-2xl mt-4">Mulai dari</p>
                <p className="text-4xl font-bold">Rp 650.000</p>
                <p className="text-white/60 mt-2">8 Course Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="py-16 bg-[#DC2626] text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold font-serif mb-4">
              Sudah Tentukan Pilihan?
            </h2>
            <p className="text-white/80 mb-6">
              Reservasi meja Anda sekarang untuk pengalaman kuliner terbaik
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
