"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "@/context/ThemeProvider";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Pages", href: "/pages", hasDropdown: true },
  { name: "Blog", href: "/blog", hasDropdown: true },
  { name: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  if (!mounted) return null;

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-[var(--bg-secondary)]/80 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-[var(--border-light)]" 
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            href="/" 
            className="group flex items-center gap-2"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-700)] flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-[var(--primary-500)]/30">
              <span className="text-white font-bold text-xl">D</span>
              <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-500)] bg-clip-text text-transparent">
              Deli Taste
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                className="relative px-4 py-2 text-[var(--text-secondary)] font-medium hover:text-[var(--primary-500)] transition-colors duration-200 group"
              >
                <span className="flex items-center gap-1">
                  {link.name}
                  {link.hasDropdown && (
                    <svg className="w-4 h-4 transform group-hover:rotate-180 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </span>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[var(--primary-500)] to-[var(--accent-500)] group-hover:w-full transition-all duration-300 rounded-full" />
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="relative w-11 h-11 rounded-xl bg-[var(--bg-card)] border border-[var(--border-light)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--primary-500)] hover:border-[var(--primary-300)] transition-all duration-300 group overflow-hidden"
              aria-label="Toggle theme"
            >
              <div className="relative z-10">
                {isDark ? (
                  <FiMoon className="w-5 h-5 animate-fade-in-up" />
                ) : (
                  <FiSun className="w-5 h-5 animate-fade-in-up" />
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-500)]/10 to-[var(--accent-500)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

            {/* Phone */}
            <a 
              href="tel:+16548475225"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-light)] text-[var(--text-secondary)] hover:text-[var(--primary-500)] hover:border-[var(--primary-300)] transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-semibold">+1 654 847 52 25</span>
            </a>

            {/* Sign In Button */}
            <Link
              href="/signin"
              className="btn-primary flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              Sign In
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-lg bg-[var(--bg-card)] border border-[var(--border-light)] flex items-center justify-center text-[var(--text-secondary)]"
            >
              {isDark ? <FiMoon className="w-5 h-5" /> : <FiSun className="w-5 h-5" />}
            </button>
            <button
              className="w-10 h-10 rounded-lg bg-gradient-to-r from-[var(--primary-500)] to-[var(--primary-700)] flex items-center justify-center text-white shadow-lg shadow-[var(--primary-500)]/30"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[var(--bg-secondary)]/95 backdrop-blur-xl border-t border-[var(--border-light)] px-4 py-6 space-y-3">
          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              onClick={handleLinkClick}
              className="block px-4 py-3 text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--primary-500)]/10 hover:text-[var(--primary-500)] transition-all duration-200"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-[var(--border-light)] space-y-3">
            <a 
              href="tel:+16548475225"
              className="flex items-center gap-2 px-4 py-3 text-[var(--text-secondary)]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +1 654 847 52 25
            </a>
            <Link
              href="/signin"
              onClick={handleLinkClick}
              className="btn-primary w-full justify-center"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

