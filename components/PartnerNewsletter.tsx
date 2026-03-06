"use client";
import { useState, useEffect } from "react";

export default function PartnerNewsletter() {
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setSubscribed(false);
      }, 3000);
    }
  };

  if (!mounted) {
    return (
      <section className="py-20 bg-[var(--bg-primary)]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Loading...</h3>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-[var(--bg-primary)] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-[var(--primary-500)]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[var(--accent-500)]/10 rounded-full blur-[120px]" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Partner Section */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 mb-20">
          {/* Courier Card */}
          <div className="group relative bg-[var(--bg-card)] rounded-3xl p-8 border border-[var(--border-light)] hover:border-[var(--primary-300)] transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-500)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--primary-100)] to-[var(--primary-200)] dark:from-[var(--primary-900)] dark:to-[var(--primary-800)] flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300">
                🛵
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">
                Get paid as a <span className="text-gradient bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-500)] bg-clip-text text-transparent">courier partner</span>
              </h3>
              <p className="text-[var(--text-secondary)] mb-6">
                Join our delivery team and earn money on your own schedule.
              </p>
              <button className="btn-secondary group-hover:bg-[var(--primary-600)] group-hover:text-white">
                Become a courier
                <svg className="w-4 h-4 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-[var(--primary-500)]/10 rounded-full blur-2xl" />
          </div>

          {/* Restaurant Card */}
          <div className="group relative bg-[var(--bg-card)] rounded-3xl p-8 border border-[var(--border-light)] hover:border-[var(--accent-300)] transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-500)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--accent-100)] to-[var(--accent-200)] dark:from-[var(--accent-900)] dark:to-[var(--accent-800)] flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300">
                🍽️
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">
                Become a <span className="text-gradient-accent bg-gradient-to-r from-[var(--accent-500)] to-[var(--accent-600)] bg-clip-text text-transparent">restaurant partner</span>
              </h3>
              <p className="text-[var(--text-secondary)] mb-6">
                Reach more customers and grow your business with us.
              </p>
              <button className="btn-accent group-hover:scale-105">
                Partner with us
                <svg className="w-4 h-4 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-[var(--accent-500)]/10 rounded-full blur-2xl" />
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="max-w-3xl mx-auto">
          <div className="relative bg-[var(--bg-card)] rounded-3xl p-8 md:p-12 border border-[var(--border-light)] overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-500)]/5 to-[var(--accent-500)]/5" />
            
            <div className="relative z-10 text-center">
              {/* Icon */}
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[var(--primary-500)] to-[var(--accent-500)] flex items-center justify-center text-white mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">
                Newsletter
              </h3>
              <p className="text-[var(--text-secondary)] mb-8">
                Don&apos;t miss promotions and discounts. Subscribe to our newsletter!
              </p>

              {/* Subscribe Form */}
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
                <div className="flex-1 relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="input-modern pl-12"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className={`btn-primary px-8 py-4 ${subscribed ? 'bg-green-500' : ''}`}
                >
                  {subscribed ? (
                    <>
                      <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Subscribed!
                    </>
                  ) : (
                    <>
                      Subscribe
                      <svg className="w-4 h-4 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </form>

              {/* Trust Note */}
              <p className="text-[var(--text-muted)] text-sm mt-4">
                🔒 We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

