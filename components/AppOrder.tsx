"use client";
import { useState, useEffect } from "react";
import { FaMapMarkerAlt, FaClock, FaDownload } from "react-icons/fa";

const features = [
  {
    icon: <FaMapMarkerAlt className="w-6 h-6" />,
    title: "Order and pay in a few minutes",
    description:
      "Choose food and pay for the order in a couple of clicks online also choose your current location using GPS.",
    color: "from-purple-500 to-violet-600",
  },
  {
    icon: <FaClock className="w-6 h-6" />,
    title: "Check Delivery Status",
    description:
      "Follow the status of your order in real time and also track the delivery path until you get it.",
    color: "from-orange-500 to-red-500",
  },
];

export default function AppOrder() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="py-20 bg-[var(--bg-secondary)]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Make Orders With Our Application</h2>
            </div>
            <div className="bg-[var(--bg-card)] h-80 rounded-2xl border border-[var(--border-light)] flex items-center justify-center">
              Loading...
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-[var(--bg-secondary)] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--primary-500)]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--accent-500)]/10 rounded-full blur-[120px]" />

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary-100)] dark:bg-[var(--primary-900)]/30 text-[var(--primary-600)] dark:text-[var(--primary-400)] text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--primary-500)] animate-pulse" />
              Mobile App
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-500)] bg-clip-text text-transparent">
                Make Orders
              </span>
              <br />
              <span className="text-[var(--text-primary)]">With Our Application</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-lg mb-10">
              Download our mobile app and experience the convenience of ordering your favorite food with just a few taps.
            </p>

            <div className="space-y-6">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="group relative flex gap-5 p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-light)] hover:border-[var(--primary-300)] transition-all duration-500 hover:-translate-x-2"
                >
                  {/* Icon Container */}
                  <div className="relative flex-shrink-0">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white shadow-lg shadow-black/10 group-hover:scale-110 transition-transform duration-300`}>
                      {feature.icon}
                    </div>
                    {/* Floating animation */}
                    <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-[var(--text-primary)] mb-2 group-hover:text-[var(--primary-600)] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="hidden md:flex items-center">
                    <div className="w-8 h-8 rounded-full bg-[var(--primary-100)] dark:bg-[var(--primary-900)] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                      <svg className="w-4 h-4 text-[var(--primary-600)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - App Screenshot */}
          <div className="relative">
            {/* Phone Mockup */}
            <div className="relative mx-auto max-w-xs">
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-500)] to-[var(--accent-500)] rounded-[3rem] blur-3xl opacity-30 animate-pulse-glow" />
              
              {/* Phone Frame */}
              <div className="relative bg-[var(--bg-dark-card)] rounded-[3rem] p-4 shadow-2xl border border-[var(--border-light)]">
                {/* Screen */}
                <div className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-[2.5rem] overflow-hidden">
                  {/* Status Bar */}
                  <div className="flex justify-between items-center px-6 py-4 text-white/80 text-xs">
                    <span>9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-2.5 rounded-sm bg-white/30" />
                      <div className="w-0.5 h-2.5 bg-white/30" />
                    </div>
                  </div>

                  {/* App Content */}
                  <div className="px-4 pb-6">
                    {/* Logo */}
                    <div className="flex items-center justify-center gap-2 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#6d28d9] flex items-center justify-center">
                        <span className="text-white font-bold">D</span>
                      </div>
                      <span className="text-white font-bold text-xl">Deli Taste</span>
                    </div>

                    {/* Search */}
                    <div className="bg-white/10 rounded-xl px-4 py-3 mb-4">
                      <div className="flex items-center gap-2 text-white/60">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <span className="text-sm">Search restaurants...</span>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      {['Pizza', 'Burgers', 'Sushi', 'More'].map((item, i) => (
                        <div key={i} className="bg-white/10 rounded-xl p-2 text-center">
                          <div className="text-lg mb-1">
                            {['🍕', '🍔', '🍣', '➕'][i]}
                          </div>
                          <div className="text-white/60 text-xs">{item}</div>
                        </div>
                      ))}
                    </div>

                    {/* Featured */}
                    <div className="bg-gradient-to-r from-[#8b5cf6]/20 to-[#f97316]/20 rounded-xl p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center text-2xl">
                          🍔
                        </div>
                        <div className="flex-1">
                          <div className="text-white font-semibold text-sm">Big Mac Special</div>
                          <div className="text-white/60 text-xs">20 min • 4.8 ★</div>
                        </div>
                        <div className="text-[#f97316] font-bold">$12</div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Nav */}
                  <div className="flex justify-around px-4 py-4 bg-black/20">
                    {['🏠', '🔍', '❤️', '👤'].map((icon, i) => (
                      <div key={i} className={`text-xl ${i === 0 ? 'text-white' : 'text-white/50'}`}>
                        {icon}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Home Indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full" />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-[var(--accent-500)] to-[var(--accent-600)] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-[var(--accent-500)]/30 animate-float">
                <FaDownload className="w-6 h-6" />
              </div>
              
              <div className="absolute -bottom-4 -left-4 px-4 py-2 bg-white dark:bg-[var(--bg-card)] rounded-xl shadow-lg flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-semibold text-[var(--text-primary)]">App Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

