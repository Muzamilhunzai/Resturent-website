"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { FaUser, FaCalendar, FaArrowRight } from "react-icons/fa";

const posts = [
  {
    author: "Antonio Refflis",
    date: "May 15, 2020",
    title: "The Traditional Recipe Of Apple Pie",
    category: "Recipe",
    image: null,
  },
  {
    author: "Carlos Bolitti",
    date: "May 14, 2020",
    title: "Famous Vanilla Bean Cupcakes",
    category: "Recipe",
    image: null,
  },
  {
    author: "Nicolas Mano",
    date: "May 12, 2020",
    title: "The Most Tasty Cake We've Ever Made",
    category: "Recipe",
    image: null,
  },
];

export default function LatestPosts() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="py-20 bg-[var(--bg-secondary)]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Latest Posts & Articles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[var(--bg-card)] rounded-2xl p-6 border border-[var(--border-light)]">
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
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-radial opacity-30" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-[var(--primary-500)]/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-[var(--accent-500)]/10 rounded-full blur-[100px]" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary-100)] dark:bg-[var(--primary-900)]/30 text-[var(--primary-600)] dark:text-[var(--primary-400)] text-sm font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--primary-500)] animate-pulse" />
            Our Blog
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Latest Posts{" "}
            <span className="text-gradient bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-500)] bg-clip-text text-transparent">
              & Articles
            </span>
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            Here you can find recipes from the most famous chefs and read useful information.
          </p>
        </div>

        {/* Posts Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, idx) => (
            <div
              key={idx}
              className="group relative"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="relative bg-[var(--bg-card)] rounded-3xl overflow-hidden border border-[var(--border-light)] hover:border-[var(--primary-300)] transition-all duration-500 group-hover:-translate-y-2">
                {/* Image */}
                <div className="relative h-48 bg-gradient-to-br from-[var(--primary-100)] to-[var(--primary-200)] dark:from-[var(--primary-900)] dark:to-[var(--primary-800)] overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl opacity-40 group-hover:scale-110 transition-transform duration-500">
                      {idx === 0 ? '🥧' : idx === 1 ? '🧁' : '🎂'}
                    </span>
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-1.5 rounded-full bg-white/90 dark:bg-[var(--bg-dark)]/90 text-[var(--primary-600)] text-sm font-semibold">
                      {post.category}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta */}
                  <div className="flex items-center text-sm text-[var(--text-muted)] mb-3 gap-4">
                    <span className="flex items-center gap-1.5">
                      <FaUser className="w-3.5 h-3.5" />
                      {post.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FaCalendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4 group-hover:text-[var(--primary-600)] transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Read More */}
                  <Link 
                    href="#" 
                    className="inline-flex items-center gap-2 text-[var(--primary-600)] font-semibold group/btn"
                  >
                    Read more
                    <FaArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Glow Effect */}
                <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-[var(--primary-500)] to-[var(--accent-500)] opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10" />
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="btn-secondary">
            View All Posts
            <svg className="w-4 h-4 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

