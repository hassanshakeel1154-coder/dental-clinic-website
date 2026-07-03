"use client";

import { motion } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Book Appointment", href: "#booking" },
];

const socials = [
  { label: "Facebook", href: "https://facebook.com", icon: "f" },
  { label: "Instagram", href: "https://instagram.com", icon: "in" },
  { label: "WhatsApp", href: "https://wa.me/923001234567", icon: "wa" },
];

export default function Footer() {
  return (
    <footer className="bg-secondary-navy text-white">
      {/* CTA band */}
      <div className="bg-gradient-to-r from-primary to-primary-brand py-14 px-5 md:px-16">
        <div className="container-max flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-sora font-bold text-2xl md:text-3xl text-white mb-2">
              Ready for a Healthier, Brighter Smile?
            </h3>
            <p className="font-inter text-white/80 text-body-md">
              Book your appointment today — same-day slots available.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <motion.a
              href="https://wa.me/923001234567?text=Hi%2C+I%27d+like+to+book+an+appointment"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white text-primary font-sora font-bold px-6 py-3 rounded-lg hover:bg-white/90 transition-all flex items-center gap-2 shadow-card"
            >
              📅 Book via WhatsApp
            </motion.a>
            <motion.a
              href="tel:+923001234567"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="border-2 border-white text-white font-sora font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-all flex items-center gap-2"
            >
              📞 Call Now
            </motion.a>
          </div>
        </div>
      </div>

      {/* Footer body */}
      <div className="py-14 px-5 md:px-16">
        <div className="container-max grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary-brand flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth={2}>
                  <path d="M12 2C9 2 7 4 7 7c0 2 .5 3 1 4l-1 8c-.2 1.5 1 2 1.5 2s1-.3 1.5-1.5c.5-1.2 1-2.5 2-2.5s1.5 1.3 2 2.5c.5 1.2 1 1.5 1.5 1.5S17 20.5 16.8 19l-1-8c.5-1 1-2 1-4 0-3-2-5-5-5z" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-sora font-bold text-white text-lg">
                Modern Mint Dental Care
              </span>
            </div>
            <p className="font-inter text-body-md text-white/60 leading-relaxed max-w-xs">
              Gentle care, confident smiles. Providing premium dental services with warmth and precision since 2016.
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:bg-primary-brand hover:text-white transition-all duration-200 font-sora font-bold text-xs"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="font-sora font-semibold text-white mb-5 text-base">Quick Links</h4>
            <ul className="flex flex-col gap-2">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="font-inter text-body-md text-white/60 hover:text-primary-brand transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sora font-semibold text-white mb-5 text-base">Contact</h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2 text-white/60 font-inter text-body-md">
                <span className="mt-0.5">📍</span>
                <span>123 Main Street, Gulberg III, Lahore, Pakistan</span>
              </li>
              <li>
                <a href="tel:+923001234567" className="flex items-center gap-2 text-white/60 font-inter text-body-md hover:text-primary-brand transition-colors">
                  <span>📞</span> +92 300 123 4567
                </a>
              </li>
              <li>
                <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/60 font-inter text-body-md hover:text-[#25D366] transition-colors">
                  <span>💬</span> WhatsApp Chat
                </a>
              </li>
              <li className="text-white/60 font-inter text-body-md flex items-start gap-2">
                <span>🕘</span>
                <span>Mon–Fri: 9am–8pm<br />Sat: 10am–5pm</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="container-max mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-inter text-label-sm text-white/40">
            © {new Date().getFullYear()} Modern Mint Dental Care. All rights reserved.
          </p>
          <p className="font-inter text-label-sm text-white/30">
            Built with ❤️ by HS Digital Zone
          </p>
        </div>
      </div>
    </footer>
  );
}
