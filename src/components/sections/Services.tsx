"use client";

import { motion } from "framer-motion";

const services = [
  {
    icon: "✨",
    title: "Teeth Whitening",
    desc: "Brighten your smile by up to 8 shades with our professional in-chair whitening treatment.",
    wa: "teeth+whitening",
    color: "from-yellow-50 to-amber-50",
    border: "border-yellow-200",
  },
  {
    icon: "🦷",
    title: "Root Canal",
    desc: "Virtually painless root canal therapy using rotary systems and digital X-rays.",
    wa: "root+canal+treatment",
    color: "from-blue-50 to-sky-50",
    border: "border-sky-200",
  },
  {
    icon: "😁",
    title: "Braces & Aligners",
    desc: "Traditional braces and clear aligner options for a straighter, more confident smile.",
    wa: "braces+or+aligners",
    color: "from-teal-50 to-emerald-50",
    border: "border-teal-200",
  },
  {
    icon: "🔩",
    title: "Dental Implants",
    desc: "Permanent, natural-looking tooth replacements that feel and function like real teeth.",
    wa: "dental+implants",
    color: "from-purple-50 to-violet-50",
    border: "border-violet-200",
  },
  {
    icon: "👶",
    title: "Pediatric Dentistry",
    desc: "Gentle, fun dental care for children — building good habits and zero fear from day one.",
    wa: "pediatric+dentistry+for+my+child",
    color: "from-pink-50 to-rose-50",
    border: "border-rose-200",
  },
  {
    icon: "🪥",
    title: "Cleaning & Scaling",
    desc: "Professional deep cleaning to remove plaque, tartar, and restore gum health.",
    wa: "teeth+cleaning+and+scaling",
    color: "from-green-50 to-lime-50",
    border: "border-green-200",
  },
  {
    icon: "🎭",
    title: "Veneers & Bonding",
    desc: "Transform chipped, discoloured, or uneven teeth with porcelain veneers or composite bonding.",
    wa: "veneers+or+bonding",
    color: "from-orange-50 to-amber-50",
    border: "border-orange-200",
  },
  {
    icon: "🚨",
    title: "Emergency Dental",
    desc: "Same-day appointments for toothaches, broken teeth, and dental emergencies.",
    wa: "dental+emergency",
    color: "from-red-50 to-rose-50",
    border: "border-red-200",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

export default function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <p className="section-label mb-3">Our Services</p>
          <h2 className="section-title text-3xl md:text-4xl mb-4">
            Everything Your Smile Needs,{" "}
            <span className="text-primary-brand">Under One Roof</span>
          </h2>
          <p className="font-inter text-body-md text-on-surface/60">
            From preventive care to complete smile transformations, our experienced
            team provides comprehensive dental services with gentle precision.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={item}>
              <motion.a
                href={`https://wa.me/923001234567?text=Hi%2C+I%27d+like+to+book+an+appointment+for+${service.wa}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className={`group card flex flex-col gap-3 bg-gradient-to-br ${service.color} border ${service.border} h-full cursor-pointer`}
              >
                <motion.span
                  className="text-4xl"
                  whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  {service.icon}
                </motion.span>
                <h3 className="font-sora font-semibold text-secondary-navy text-lg">
                  {service.title}
                </h3>
                <p className="font-inter text-body-md text-on-surface/65 leading-relaxed flex-1">
                  {service.desc}
                </p>
                <span className="font-inter text-label-md text-primary group-hover:text-primary-brand transition-colors duration-200 flex items-center gap-1 mt-auto">
                  Book this service →
                </span>
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
