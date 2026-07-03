"use client";

import { motion } from "framer-motion";

const reasons = [
  {
    icon: "🔬",
    title: "Latest Technology",
    desc: "Digital X-rays, rotary endodontics, and LED whitening for precision results with minimal discomfort.",
  },
  {
    icon: "💉",
    title: "Painless Procedures",
    desc: "We use topical anesthetics and gentle techniques so you barely feel a thing — even for complex work.",
  },
  {
    icon: "🧼",
    title: "Sterilized Environment",
    desc: "Hospital-grade autoclave sterilization and single-use instruments for your complete peace of mind.",
  },
  {
    icon: "⏰",
    title: "Flexible Timings",
    desc: "Morning, evening, and weekend slots available. Same-day emergency appointments guaranteed.",
  },
  {
    icon: "💬",
    title: "Patient Communication",
    desc: "We explain everything before we start. No surprises — just transparent, honest dental care.",
  },
  {
    icon: "💳",
    title: "Easy Payment Plans",
    desc: "Flexible installment plans available for major treatments. We believe great care should be accessible.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function WhyUs() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary/5 to-primary-brand/10">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <p className="section-label mb-3">Why Choose Us</p>
          <h2 className="section-title text-3xl md:text-4xl mb-4">
            The Modern Mint{" "}
            <span className="text-primary-brand">Difference</span>
          </h2>
          <p className="font-inter text-body-md text-on-surface/60">
            We&apos;re not just another dental clinic. Here&apos;s what makes
            us the trusted choice for over 1,200 patients.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((r) => (
            <motion.div
              key={r.title}
              variants={item}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-card border border-outline/10 flex flex-col gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-brand/10 flex items-center justify-center text-2xl border border-primary-brand/20">
                {r.icon}
              </div>
              <div>
                <h3 className="font-sora font-semibold text-secondary-navy text-lg mb-2">
                  {r.title}
                </h3>
                <p className="font-inter text-body-md text-on-surface/65 leading-relaxed">
                  {r.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
