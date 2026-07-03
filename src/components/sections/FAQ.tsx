"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Does the treatment hurt?",
    a: "We use the latest pain management techniques including topical anesthetics and gentle rotary instruments. Most patients are surprised at how comfortable modern dental procedures have become. We also offer anxiety management options for nervous patients.",
  },
  {
    q: "What are your working hours?",
    a: "We're open Monday to Friday 9am–8pm and Saturday 10am–5pm. Emergency dental services are available 7 days a week — call or WhatsApp us anytime for same-day emergency slots.",
  },
  {
    q: "Do you accept walk-in patients?",
    a: "Yes, we do our best to accommodate walk-ins. However, we recommend booking in advance to avoid waiting, especially for routine checkups and elective treatments. WhatsApp us for the quickest response.",
  },
  {
    q: "How long does teeth whitening take?",
    a: "Our professional in-chair LED whitening session takes approximately 60–90 minutes and can brighten your smile by up to 8 shades in a single visit. We also offer take-home whitening kits for gradual results.",
  },
  {
    q: "Is it safe to bring my child?",
    a: "Absolutely! We have a dedicated pediatric dentistry service with child-friendly techniques and a welcoming environment designed to make kids feel comfortable. We recommend starting dental visits from age 2–3.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Yes, flexible installment plans are available for major treatments such as implants, braces, and full mouth restorations. We believe quality dental care should be accessible — ask us about our plans during your consultation.",
  },
  {
    q: "How often should I get a dental checkup?",
    a: "We recommend a professional cleaning and checkup every 6 months. Regular visits help catch small problems before they become expensive ones — and keep your smile looking its best.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-surface-low">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <p className="section-label mb-3">Common Questions</p>
          <h2 className="section-title text-3xl md:text-4xl mb-4">
            Frequently Asked{" "}
            <span className="text-primary-brand">Questions</span>
          </h2>
          <p className="font-inter text-body-md text-on-surface/60">
            Everything you need to know before your visit. Can&apos;t find your answer?{" "}
            <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-brand underline underline-offset-2 transition-colors">
              Ask us on WhatsApp
            </a>
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="bg-white rounded-xl border border-outline/10 shadow-card overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left group"
                aria-expanded={open === i}
              >
                <span className="font-sora font-semibold text-secondary-navy text-base md:text-lg pr-4 group-hover:text-primary transition-colors duration-200">
                  {faq.q}
                </span>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="flex-shrink-0 w-7 h-7 rounded-full bg-primary-brand/10 flex items-center justify-center text-primary font-bold text-lg"
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 border-t border-outline/10 pt-4">
                      <p className="font-inter text-body-md text-on-surface/70 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
