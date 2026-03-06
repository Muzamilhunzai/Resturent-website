"use client";
import { useState, useEffect } from "react";

const steps = [
  {
    step: "STEP 1",
    title: "Choose Location",
    description:
      "Enter your address or choose your current location using app.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    step: "STEP 2",
    title: "Order Favorite Food",
    description: "Choose your favorite food and a payment method.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    step: "STEP 3",
    title: "Fast Delivery",
    description:
      "Get it delivered right to your door in 1 hour or less.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

export default function Steps() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="py-20 bg-[var(--bg-primary)]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[var(--bg-card)] rounded-2xl p-8 border border-[var(--border-light)]">
                <div className="w-16 h-16 rounded-2xl bg-[var(--primary-100)]" />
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
      <div className="absolute inset-0 bg-gradient-radial opacity-50" />
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[var(--primary-500)]/10 rounded-full blur-[80px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[var(--accent-500)]/10 rounded-full blur-[80px]" />

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((item, idx) => (
            <div 
              key={idx}
              className="group relative"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              {/* Connection Line */}
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[calc(50%+40px)] w-[calc(100%-80px)] h-0.5 bg-gradient-to-r from-[var(--primary-300)] to-[var(--primary-200)]">
                  <div className="absolute top-1/2 left-0 w-3 h-3 -translate-y-1/2 rounded-full bg-[var(--primary-500)] animate-pulse" />
                </div>
              )}

              {/* Card */}
              <div className="relative bg-[var(--bg-card)] rounded-3xl p-8 border border-[var(--border-light)] hover:border-[var(--primary-300)] transition-all duration-500 group-hover:-translate-y-2 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-[var(--primary-500)]/10">
                {/* Number Badge */}
                <div className="absolute -top-4 left-8 w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-700)] flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-[var(--primary-500)]/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {idx + 1}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--primary-100)] to-[var(--primary-200)] dark:from-[var(--primary-900)] dark:to-[var(--primary-800)] flex items-center justify-center text-[var(--primary-600)] dark:text-[var(--primary-400)] mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {item.icon}
                </div>

                {/* Content */}
                <div className="text-[var(--primary-600)] dark:text-[var(--primary-400)] font-bold text-sm tracking-wider mb-2">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--primary-600)] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--primary-500)]/5 to-[var(--accent-500)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

