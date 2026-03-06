"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Promotion() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="py-20 bg-gradient-to-r from-[#7c3aed] to-[#4c1d95]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Loading...</h2>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#7c3aed] via-[#5b21b6] to-[#4c1d95]" />
      
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Shapes */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-float" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-[var(--accent-500)]/20 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[var(--cyan-500)]/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDMydjJoLTJ2LTJoMnptMC00aDJ2MmgtMnYtMnptLTQgNHYyaC0ydi0yaDJ6bTQtOGgydjJoLTJ2LTJ6bTgtOGgydjJoLTJ2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-500)] animate-pulse" />
          <span className="text-white/90 text-sm font-medium">Limited Time Offer</span>
        </div>

        {/* Main Heading */}
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 animate-fade-in-up delay-100">
          <span className="text-white">Make Your First Order </span>
          <br />
          <span className="text-gradient-accent bg-gradient-to-r from-[#fbbf24] via-[#f97316] to-[#fb923c] bg-clip-text text-transparent">
            And Get 50% Off
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-xl text-white/80 mb-4 max-w-2xl mx-auto animate-fade-in-up delay-200">
          Get It Delivered Right To Your Door.
        </p>

        {/* Description */}
        <p className="text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-300">
          If you order food delivery from us for the first time then we have a gift - 50% discount for you on the first order. You just need to register and order your favorite food.
        </p>

        {/* CTA Button */}
        <Link
          href="/order"
          className="inline-flex items-center gap-3 px-10 py-4 bg-white text-[var(--primary-700)] font-bold text-lg rounded-2xl hover:bg-[var(--accent-500)] hover:text-white transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-xl animate-fade-in-up delay-400 group"
        >
          Order Products
          <svg 
            className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>

        {/* Floating Discount Badge */}
        <div className="absolute top-1/4 right-10 w-24 h-24 bg-[var(--accent-500)] rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-2xl shadow-[var(--accent-500)]/50 animate-float rotate-6 hidden lg:block">
          -50%
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-8 mt-16 animate-fade-in-up delay-500">
          <div className="flex items-center gap-2 text-white/70">
            <svg className="w-5 h-5 text-[var(--accent-500)]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">Secure Payment</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <svg className="w-5 h-5 text-[var(--accent-500)]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">Fast Delivery</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <svg className="w-5 h-5 text-[var(--accent-500)]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">24/7 Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}

