"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const word = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: "easeOut" as const } },
};

function AnimatedHeadline({ text }: { text: string }) {
  return (
    <motion.h1
      variants={container}
      initial="hidden"
      animate="show"
      className="font-sora font-bold text-secondary-navy text-4xl md:text-5xl lg:text-6xl leading-tight text-balance"
      aria-label={text}
    >
      {text.split(" ").map((w, i) => (
        <motion.span key={i} variants={word} className="inline-block mr-3">
          {w === "Smiles" ? (
            <span className="text-primary-brand">{w}</span>
          ) : w === "Care," ? (
            <span className="text-primary">{w}</span>
          ) : (
            w
          )}
        </motion.span>
      ))}
    </motion.h1>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden gradient-bg pt-16"
    >
      {/* Animated blob backgrounds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, 20, 0], y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="blob-bg absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary-brand"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, -25, 0], y: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="blob-bg absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-primary-light"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], x: [0, 15, 0], y: [0, 25, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="blob-bg absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-accent/20"
        />
      </div>

      <div className="container-max section-padding relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Copy */}
        <div className="flex flex-col gap-6">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-primary-brand/10 text-primary border border-primary-brand/30 px-4 py-2 rounded-full w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-primary-brand animate-pulse-slow" />
            <span className="font-inter text-label-md">Now Accepting New Patients</span>
          </motion.div>

          {/* Headline with staggered reveal */}
          <AnimatedHeadline text="Gentle Care, Confident Smiles" />

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="font-inter text-body-lg text-on-surface/70 max-w-lg leading-relaxed"
          >
            Experience world-class dental care in a warm, calming environment.
            We combine clinical precision with genuine compassion — so you leave
            with a smile you&apos;re proud of.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="https://wa.me/923001234567?text=Hi%2C+I%27d+like+to+book+an+appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent text-base px-8 py-4 shadow-coral"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-5 h-5 fill-white"><path d="M16 3C8.82 3 3 8.82 3 16c0 2.44.67 4.73 1.84 6.7L3 29l6.48-1.8A13 13 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3z"/></svg>
              Book Appointment
            </a>
            <a href="tel:+923001234567" className="btn-ghost text-base px-8 py-4">
              📞 Call Now
            </a>
          </motion.div>

          {/* Social proof mini-bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="flex items-center gap-4 pt-2"
          >
            <div className="flex -space-x-2">
              {["#2dd4bf","#006b5f","#ff6b6b","#1e293b"].map((c, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold" style={{ background: c }}>
                  {["S","A","F","M"][i]}
                </div>
              ))}
            </div>
            <div>
              <div className="flex text-yellow-400 text-sm">★★★★★</div>
              <p className="font-inter text-label-sm text-on-surface/60">1,200+ happy patients</p>
            </div>
          </motion.div>
        </div>

        {/* Right: Floating visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex justify-center items-center"
        >
          {/* Floating card */}
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10"
          >
            {/* Main decorative circle */}
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-brand/20 to-primary/10 animate-blob" />
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-white to-surface-low flex items-center justify-center shadow-modal">
                {/* Tooth illustration */}
                <svg viewBox="0 0 120 120" className="w-40 h-40" fill="none">
                  <ellipse cx="60" cy="55" rx="36" ry="34" fill="#e0f7f5" stroke="#2dd4bf" strokeWidth="2" />
                  <path d="M38 55 Q44 45 52 50 Q58 54 60 52 Q62 50 68 50 Q76 45 82 55 Q84 65 80 76 C78 84 74 88 70 87 C68 86 66 82 64 80 Q62 78 60 80 Q58 82 56 80 C54 78 52 86 50 87 C46 88 42 84 40 76 Q36 65 38 55Z" fill="white" stroke="#006b5f" strokeWidth="1.5" />
                  <path d="M52 50 Q56 57 60 52 Q64 57 68 50" stroke="#2dd4bf" strokeWidth="1.5" fill="none" />
                </svg>
              </div>
            </div>

            {/* Floating info cards */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -top-4 -right-4 bg-white rounded-xl shadow-modal px-4 py-3 flex items-center gap-2 border border-outline/10"
            >
              <span className="text-2xl">😊</span>
              <div>
                <p className="font-sora font-bold text-secondary-navy text-sm">1,200+</p>
                <p className="font-inter text-label-sm text-on-surface/60">Happy Patients</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-modal px-4 py-3 flex items-center gap-2 border border-outline/10"
            >
              <span className="text-2xl">🏆</span>
              <div>
                <p className="font-sora font-bold text-secondary-navy text-sm">8+ Years</p>
                <p className="font-inter text-label-sm text-on-surface/60">Experience</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-1/2 -right-16 bg-accent text-white rounded-xl shadow-coral px-4 py-3 flex items-center gap-2"
            >
              <span className="text-xl">📅</span>
              <div>
                <p className="font-sora font-bold text-sm">Available</p>
                <p className="font-inter text-xs opacity-80">Today</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="font-inter text-label-sm text-on-surface/40">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 border-2 border-outline/30 rounded-full flex justify-center pt-1"
        >
          <div className="w-1 h-2 bg-outline/40 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
