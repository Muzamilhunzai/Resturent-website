"use client";
import { useState, useEffect } from "react";

const places = [
  { name: "Restaurant", emoji: "🍽️" },
  { name: "Bulgarian Restaurant", emoji: "🥙" },
  { name: "Sushi Taste", emoji: "🍣" },
  { name: "Hot Pastry Cafe", emoji: "🥐" },
  { name: "Beer Power", emoji: "🍺" },
];

export default function Restaurants() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="py-20 bg-[var(--bg-secondary)]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Restaurants & Cafes</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-[var(--bg-card)] px-6 py-3 rounded-full">
                Loading...
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-[var(--bg-secondary)] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-dots opacity-50" />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary-100)] dark:bg-[var(--primary-900)]/30 text-[var(--primary-600)] dark:text-[var(--primary-400)] text-sm font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--primary-500)] animate-pulse" />
            Trusted Partners
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-500)] bg-clip-text text-transparent">
              Restaurants
            </span>{" "}
            <span className="text-[var(--text-primary)]">& Cafes</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            The best restaurants and cafes that have been working with us for a long time.
          </p>
        </div>

        {/* Restaurant Tags */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {places.map((place, idx) => (
            <div
              key={idx}
              className="group relative"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="relative px-8 py-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-light)] hover:border-[var(--primary-300)] transition-all duration-300 cursor-pointer group-hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--primary-500)]/10">
                {/* Icon */}
                <span className="text-2xl mr-2 group-hover:scale-125 inline-block transition-transform duration-300">
                  {place.emoji}
                </span>
                
                {/* Text */}
                <span className="text-[var(--text-primary)] font-semibold text-lg">
                  {place.name}
                </span>

                {/* Gradient Border on Hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[var(--primary-500)] via-[var(--accent-500)] to-[var(--cyan-500)] opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </div>
              
              {/* Floating animation on hover */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-[var(--primary-500)] to-[var(--accent-500)] opacity-0 group-hover:opacity-30 blur-xl transition-all duration-300 group-hover:scale-110" />
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <a 
            href="#" 
            className="inline-flex items-center gap-2 text-[var(--primary-600)] font-semibold hover:gap-4 transition-all duration-300 group"
          >
            View All List
            <svg 
              className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

