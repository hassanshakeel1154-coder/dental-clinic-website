"use client";

import { motion } from "framer-motion";

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.4 }}
        className="bg-white text-secondary-navy text-sm font-inter font-medium px-3 py-1.5 rounded-full shadow-card border border-outline/10 whitespace-nowrap"
      >
        Chat with us 💬
      </motion.div>

      {/* Button */}
      <motion.a
        href="https://wa.me/923001234567?text=Hi%2C+I%27d+like+to+book+a+dental+appointment"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)]"
      >
        {/* Pulse rings */}
        <motion.span
          animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          className="absolute inset-0 rounded-full bg-[#25D366]"
        />
        <motion.span
          animate={{ scale: [1, 1.4], opacity: [0.3, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.4 }}
          className="absolute inset-0 rounded-full bg-[#25D366]"
        />
        {/* WhatsApp icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-8 h-8 fill-white relative z-10"
        >
          <path d="M16 3C8.82 3 3 8.82 3 16c0 2.44.67 4.73 1.84 6.7L3 29l6.48-1.8A13 13 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm6.3 18.17c-.26.73-1.52 1.4-2.1 1.49-.55.08-1.24.12-2-.12-.46-.14-1.06-.33-1.82-.65-3.2-1.38-5.28-4.6-5.44-4.81-.16-.21-1.3-1.73-1.3-3.3 0-1.57.82-2.34 1.11-2.66.28-.32.61-.4.82-.4.2 0 .41 0 .59.01.19.01.45-.07.7.54.26.62.88 2.14.96 2.3.08.16.13.34.03.55-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.14-.3.3-.13.58.17.28.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.13.64-.08.17-.2.73-.85.93-1.14.2-.29.39-.24.65-.14.27.1 1.7.8 2 .95.3.14.5.21.57.33.08.13.08.74-.18 1.47z" />
        </svg>
      </motion.a>
    </div>
  );
}
