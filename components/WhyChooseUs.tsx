"use client";
import { useState, useEffect } from "react";

const features = [
  {
    title: "Discount System",
    description:
      "We have a favorable discount system for our regular customers.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
      </svg>
    ),
    color: "from-purple-500 to-violet-600",
  },
  {
    title: "Express Delivery",
    description:
      "The hottest food & fastest delivery to any location of your city.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: "from-orange-500 to-red-500",
  },
  {
    title: "50+ Restaurants",
    description:
      "Large selection of restaurants and cafes throughout the country.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    color: "from-cyan-500 to-blue-500",
  },
];

export default function WhyChooseUs() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="py-20 bg-[var(--bg-primary)]">
        <div className="container mx-auto px-4">
          <p className="text-center text-[var(--text-muted)] uppercase tracking-widest text-sm mb-2">The reason why</p>
          <h2 className="text-3xl font-bold text-center mb-4">Why People Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[var(--bg-card)] rounded-2xl p-8 text-center border border-[var(--border-light)]">
                <div className="w-20 h-20 rounded-2xl bg-[var(--primary-100)] mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Loading...</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-[var(--bg-primary)] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute top-20 left-0 w-96 h-96 bg-[var(--primary-500)]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-[var(--accent-500)]/10 rounded-full blur-[120px]" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[var(--text-muted)] uppercase tracking-[0.2em] text-sm font-semibold mb-3">
            The reason why
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why{" "}
            <span className="text-gradient bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-500)] bg-clip-text text-transparent">
              People
            </span>{" "}
            Choose Us
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            We have many advantages but we will highlight only some of them, look below.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="group relative"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="relative bg-[var(--bg-card)] rounded-3xl p-8 border border-[var(--border-light)] hover:border-[var(--primary-300)] transition-all duration-500 group-hover:-translate-y-3">
                {/* Icon Container */}
                <div className="relative w-20 h-20 rounded-2xl mb-6 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feat.color} opacity-20 group-hover:opacity-40 transition-opacity duration-300`} />
                  <div className={`absolute inset-0 flex items-center justify-center text-[var(--primary-600)] group-hover:scale-110 transition-transform duration-300`}>
                    {feat.icon}
                  </div>
                  {/* Glow Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feat.color} opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--primary-600)] transition-colors">
                  {feat.title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {feat.description}
                </p>

                {/* Arrow on Hover */}
                <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-[var(--primary-100)] dark:bg-[var(--primary-900)] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                  <svg className="w-5 h-5 text-[var(--primary-600)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--primary-500)]/5 via-transparent to-[var(--accent-500)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

