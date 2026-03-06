"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { FaFacebook, FaTwitter, FaInstagram, FaPaypal, FaGooglePay, FaApplePay, FaEnvelope, FaMapMarkerAlt, FaPhone, FaClock } from "react-icons/fa";

const socialLinks = [
  { icon: <FaFacebook className="w-5 h-5" />, name: "Facebook", href: "#" },
  { icon: <FaTwitter className="w-5 h-5" />, name: "Twitter", href: "#" },
  { icon: <FaInstagram className="w-5 h-5" />, name: "Instagram", href: "#" },
];

const paymentMethods = [
  { icon: <FaPaypal className="w-6 h-6" />, name: "PayPal" },
  { icon: <FaGooglePay className="w-6 h-6" />, name: "Google Pay" },
  { icon: <FaApplePay className="w-6 h-6" />, name: "Apple Pay" },
];

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Blog", href: "/blog" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <footer className="bg-[var(--bg-dark)] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            Loading...
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-[var(--bg-dark)] text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#12121a] to-[#1a1a2e]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--primary-500)]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[var(--accent-500)]/10 rounded-full blur-[120px]" />

      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-700)] flex items-center justify-center shadow-lg shadow-[var(--primary-500)]/30">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <span className="text-2xl font-bold text-white">Deli Taste</span>
            </Link>
            <p className="text-white/60 mb-6 leading-relaxed">
              Your favorite food delivered right to your door. Fresh, hot, and delicious!
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/70">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <FaPhone className="w-4 h-4" />
                </div>
                <span>+1 654 847 52 25</span>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <FaEnvelope className="w-4 h-4" />
                </div>
                <span>hello@delitaste.com</span>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <FaMapMarkerAlt className="w-4 h-4" />
                </div>
                <span>123 Food Street, NYC</span>
              </div>
            </div>
          </div>

          {/* Working Schedule */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Working Schedule</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--primary-500)]/20 flex items-center justify-center">
                  <FaClock className="w-4 h-4 text-[var(--primary-400)]" />
                </div>
                <div>
                  <p className="text-white/90 font-medium">Mon - Sat</p>
                  <p className="text-white/60 text-sm">9:00 am - 10:00 pm</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--accent-500)]/20 flex items-center justify-center">
                  <FaClock className="w-4 h-4 text-[var(--accent-400)]" />
                </div>
                <div>
                  <p className="text-white/90 font-medium">Sunday</p>
                  <p className="text-white/60 text-sm">10:00 am - 8:00 pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link 
                    href={link.href} 
                    className="text-white/70 hover:text-[var(--primary-400)] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-[var(--primary-400)] transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Payment */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Follow Us</h4>
            <div className="flex gap-3 mb-8">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-white/70 hover:bg-[var(--primary-500)] hover:text-white transition-all duration-300 hover:-translate-y-1"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <h4 className="text-lg font-bold text-white mb-4">Payment Options</h4>
            <div className="flex flex-wrap gap-3">
              {paymentMethods.map((method, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 rounded-lg bg-white/10 text-white/80 flex items-center gap-2 text-sm"
                >
                  {method.icon}
                  {method.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} DeliTaste. All Rights Reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-white/50">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
              <Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

