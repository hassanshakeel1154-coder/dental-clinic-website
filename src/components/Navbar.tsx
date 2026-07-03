"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#booking" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-card border-b border-outline/10"
          : "bg-transparent"
      }`}
    >
      <div className="container-max px-5 md:px-16 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary-brand flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth={2}>
              <path d="M12 2C9 2 7 4 7 7c0 2 .5 3 1 4l-1 8c-.2 1.5 1 2 1.5 2s1-.3 1.5-1.5c.5-1.2 1-2.5 2-2.5s1.5 1.3 2 2.5c.5 1.2 1 1.5 1.5 1.5S17 20.5 16.8 19l-1-8c.5-1 1-2 1-4 0-3-2-5-5-5z" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-sora font-bold text-secondary-navy text-lg leading-tight">
            Modern Mint<br />
            <span className="text-primary text-xs font-normal tracking-wide">Dental Care</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-inter text-label-md text-on-surface hover:text-primary transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary-brand after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/923001234567?text=Hi%2C+I%27d+like+to+book+an+appointment"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent text-sm py-2 px-4"
          >
            Book Now
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-surface-container transition-colors"
          aria-label="Toggle menu"
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span className={`block h-0.5 bg-secondary-navy transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block h-0.5 bg-secondary-navy transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-secondary-navy transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white/95 backdrop-blur-md border-t border-outline/10 overflow-hidden"
          >
            <nav className="flex flex-col px-5 py-4 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-inter font-medium text-on-surface py-3 px-3 rounded-lg hover:bg-surface-container hover:text-primary transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://wa.me/923001234567?text=Hi%2C+I%27d+like+to+book+an+appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent text-sm mt-2 justify-center"
              >
                📅 Book Appointment
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
