"use client";
import { useState, useEffect } from "react";
import { FaShoppingCart, FaHeart, FaStar } from "react-icons/fa";

const categories = [
  { name: "Meat", emoji: "🥩", active: true },
  { name: "Pizza", emoji: "🍕", active: false },
  { name: "Fastfood", emoji: "🍔", active: false },
  { name: "Sushi", emoji: "🍣", active: false },
  { name: "Vegetarian Food", emoji: "🥗", active: false },
];

const dishes = [
  { 
    name: "Rib-Eye Steaks", 
    price: 15.69, 
    image: null,
    rating: 4.8,
    reviews: 124,
    category: "Meat"
  },
  { 
    name: "Top Sirloin Steaks", 
    price: 25.39, 
    image: null,
    rating: 4.9,
    reviews: 89,
    category: "Meat"
  },
  { 
    name: "T-Bone Steaks", 
    price: 18.99, 
    image: null,
    rating: 4.7,
    reviews: 156,
    category: "Meat"
  },
  { 
    name: "Strip Steaks", 
    price: 16.89, 
    image: null,
    rating: 4.6,
    reviews: 98,
    category: "Meat"
  },
];

export default function PopularDishes() {
  const [mounted, setMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Meat");
  const [hoveredDish, setHoveredDish] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="py-20 bg-[var(--bg-primary)]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Popular Dishes</h2>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat, idx) => (
              <button key={idx} className="px-4 py-2 rounded-full border border-[var(--border-light)]">
                {cat.name}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1,2,3,4].map((i) => (
              <div key={i} className="border rounded-2xl p-4 text-center">
                <div className="bg-[var(--bg-secondary)] h-40 w-full mb-4 rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-[var(--bg-primary)] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-radial opacity-30" />
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[var(--primary-500)]/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[var(--accent-500)]/10 rounded-full blur-[100px]" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary-100)] dark:bg-[var(--primary-900)]/30 text-[var(--primary-600)] dark:text-[var(--primary-400)] text-sm font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--primary-500)] animate-pulse" />
            Popular Menu
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Popular{" "}
            <span className="text-gradient bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-500)] bg-clip-text text-transparent">
              Dishes
            </span>
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            Discover our most ordered dishes by customers
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat.name)}
              className={`relative px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === cat.name
                  ? "text-white shadow-lg shadow-[var(--primary-500)]/30"
                  : "text-[var(--text-secondary)] bg-[var(--bg-card)] border border-[var(--border-light)] hover:border-[var(--primary-300)] hover:text-[var(--primary-600)]"
              }`}
              style={{
                background: activeCategory === cat.name 
                  ? "linear-gradient(135deg, var(--primary-500) 0%, var(--primary-700) 100%)" 
                  : undefined
              }}
            >
              <span className="mr-2">{cat.emoji}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dish Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish, idx) => (
            <div
              key={idx}
              className="group relative"
              onMouseEnter={() => setHoveredDish(idx)}
              onMouseLeave={() => setHoveredDish(null)}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className={`relative bg-[var(--bg-card)] rounded-3xl p-4 border border-[var(--border-light)] hover:border-[var(--primary-300)] transition-all duration-500 ${hoveredDish === idx ? '-translate-y-2 shadow-xl shadow-[var(--primary-500)]/10' : ''}`}>
                {/* Image Container */}
                <div className="relative h-40 rounded-2xl mb-4 overflow-hidden bg-gradient-to-br from-[var(--primary-100)] to-[var(--primary-200)] dark:from-[var(--primary-900)] dark:to-[var(--primary-800)]">
                  {/* Placeholder Image */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl opacity-50 group-hover:scale-110 transition-transform duration-500">🥩</span>
                  </div>
                  
                  {/* Wishlist Button */}
                  <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 dark:bg-[var(--bg-dark)]/90 flex items-center justify-center text-[var(--text-muted)] hover:text-red-500 transition-colors duration-300 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0">
                    <FaHeart className="w-4 h-4" />
                  </button>

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 dark:bg-[var(--bg-dark)]/90 text-xs font-semibold text-[var(--text-secondary)]">
                    {dish.category}
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <p className="text-sm text-[var(--text-muted)] mb-1">Few things are better than a</p>
                <h3 className="font-bold text-lg text-[var(--text-primary)] mb-1 group-hover:text-[var(--primary-600)] transition-colors">
                  {dish.name}
                </h3>
                <p className="text-sm text-[var(--text-muted)] mb-3">properly grilled steak.</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    <FaStar className="w-4 h-4 text-yellow-400" fill="currentColor" />
                    <span className="font-semibold text-sm">{dish.rating}</span>
                  </div>
                  <span className="text-[var(--text-muted)] text-sm">({dish.reviews} reviews)</span>
                </div>

                {/* Price & Add Button */}
                <div className="flex items-center justify-between">
                  <div className="text-xl font-bold text-gradient bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-500)] bg-clip-text text-transparent">
                    ${dish.price.toFixed(2)}
                  </div>
                  <button className={`w-10 h-10 rounded-xl bg-gradient-to-r from-[var(--primary-500)] to-[var(--primary-700)] text-white flex items-center justify-center transition-all duration-300 ${hoveredDish === idx ? 'scale-110 shadow-lg shadow-[var(--primary-500)]/30' : ''}`}>
                    <FaShoppingCart className="w-4 h-4" />
                  </button>
                </div>

                {/* Glow Effect */}
                <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-[var(--primary-500)] to-[var(--accent-500)] opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10" />
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="btn-secondary">
            View All Dishes
            <svg className="w-4 h-4 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

