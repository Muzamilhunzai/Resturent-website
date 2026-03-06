"use client";
import { useState, useEffect } from "react";

export default function Testimonials() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="py-20 bg-[var(--bg-secondary)]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">Testimonials</h2>
          <h3 className="text-xl text-center text-[var(--text-muted)] mb-8">Happy Clients Say</h3>
          <div className="max-w-3xl mx-auto bg-[var(--bg-card)] p-8 rounded-2xl border border-[var(--border-light)]">
            Loading...
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-[var(--bg-secondary)] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-radial opacity-50" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-[var(--primary-500)]/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-[var(--accent-500)]/10 rounded-full blur-[100px]" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary-100)] dark:bg-[var(--primary-900)]/30 text-[var(--primary-600)] dark:text-[var(--primary-400)] text-sm font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--primary-500)] animate-pulse" />
            Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Happy{" "}
            <span className="text-gradient bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-500)] bg-clip-text text-transparent">
              Clients
            </span>{" "}
            Say
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-[var(--bg-card)] rounded-3xl p-8 md:p-12 border border-[var(--border-light)] hover:border-[var(--primary-300)] transition-all duration-500 group">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--primary-500)] to-[var(--accent-500)] flex items-center justify-center text-white shadow-xl shadow-[var(--primary-500)]/30">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            {/* Content */}
            <div className="pt-8">
              <p className="text-xl md:text-2xl text-[var(--text-primary)] leading-relaxed mb-8 italic">
                "Very fast delivery. I recommend to everyone. The food is very hot and fresh and also as tasty as in a restaurant. The application is very convenient and understandable."
              </p>

              {/* Divider */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[var(--border-light)] to-transparent" />
              </div>

              {/* Author Info */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--primary-400)] to-[var(--primary-600)] flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-[var(--primary-500)]/30">
                    MB
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[var(--accent-500)] border-2 border-white dark:border-[var(--bg-card)] flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-[var(--text-primary)] text-lg">Marco Bituchini</p>
                    <p className="text-[var(--text-muted)] text-sm">May 16, 2020</p>
                  </div>
                </div>

                {/* Rating Badge */}
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[var(--primary-500)] to-[var(--accent-500)] text-white font-semibold">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span>Amazing taste</span>
                </div>
              </div>
            </div>

            {/* Hover Glow */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--primary-500)]/5 to-[var(--accent-500)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            <button className="w-3 h-3 rounded-full bg-[var(--primary-500)] transition-all duration-300 hover:scale-125" />
            <button className="w-3 h-3 rounded-full bg-[var(--border-light)] hover:bg-[var(--primary-400)] transition-all duration-300" />
            <button className="w-3 h-3 rounded-full bg-[var(--border-light)] hover:bg-[var(--primary-400)] transition-all duration-300" />
          </div>
        </div>
      </div>
    </section>
  );
}

