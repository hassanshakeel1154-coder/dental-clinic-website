"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const credentials = [
  { icon: "🎓", label: "BDS — University of Health Sciences" },
  { icon: "🏅", label: "FCPS (Orthodontics) — CPSP Pakistan" },
  { icon: "🌍", label: "Member, Pakistan Dental Association" },
  { icon: "🔬", label: "Certified in Aesthetic Dentistry" },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-surface-low">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 h-80 md:w-80 md:h-96">
              {/* Decorative bg */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary-brand/20 to-transparent rounded-3xl" />

              {/* Doctor photo */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-primary-brand/20 shadow-modal">
                <Image
                  src="/images/doctor-photo.jpg"
                  alt="Dr. Sarah Khan — BDS, FCPS — Modern Mint Dental Care"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 288px, 320px"
                  priority
                />
                {/* Subtle gradient overlay at bottom for name badge readability */}
                <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Floating name badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-modal px-4 py-3 border border-outline/10"
              >
                <p className="font-sora font-bold text-secondary-navy text-sm">Dr. Sarah Khan</p>
                <p className="font-inter text-label-sm text-primary">BDS, FCPS (Ortho)</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div>
              <p className="section-label mb-2">Meet the Doctor</p>
              <h2 className="font-sora font-bold text-3xl md:text-4xl text-secondary-navy leading-tight">
                Your Care is Our{" "}
                <span className="text-primary-brand">Greatest Priority</span>
              </h2>
            </div>

            <p className="font-inter text-body-lg text-on-surface/70 leading-relaxed">
              Hi, I&apos;m <strong className="text-secondary-navy">Dr. Sarah Khan</strong>, and I&apos;ve spent
              over 8 years helping patients overcome dental anxiety and achieve
              the confident smile they deserve. I believe great dentistry
              starts with listening — understanding your concerns before
              anything else.
            </p>

            <p className="font-inter text-body-md text-on-surface/60 leading-relaxed">
              At Modern Mint, we use the latest technology to make every
              procedure as comfortable and painless as possible. Whether
              you&apos;re coming in for a routine cleaning or a full smile
              transformation, you&apos;re in safe hands.
            </p>

            {/* Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {credentials.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 border border-outline/10 shadow-card"
                >
                  <span className="text-xl">{c.icon}</span>
                  <span className="font-inter text-label-md text-on-surface">{c.label}</span>
                </motion.div>
              ))}
            </div>

            <a
              href="https://wa.me/923001234567?text=Hi+Dr.+Sarah%2C+I+saw+your+profile+and+would+like+to+book+a+consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-fit mt-2"
            >
              Book a Consultation
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
