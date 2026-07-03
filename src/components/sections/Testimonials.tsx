"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Ayesha Malik",
    role: "Whitening Patient",
    initials: "AM",
    color: "#2dd4bf",
    stars: 5,
    text: "I was terrified of the dentist for years. Dr. Sarah made me feel completely at ease. The teeth whitening results were absolutely stunning — my confidence has skyrocketed!",
  },
  {
    name: "Farhan Ahmed",
    role: "Orthodontic Patient",
    initials: "FA",
    color: "#006b5f",
    stars: 5,
    text: "Had my braces treatment done here over 18 months. The team was incredibly professional and patient. Best investment I ever made in my appearance!",
  },
  {
    name: "Sana Iqbal",
    role: "Pediatric Patient's Parent",
    initials: "SI",
    color: "#ff6b6b",
    stars: 5,
    text: "Brought my 7-year-old who was scared of dentists. Dr. Sarah was amazing with him — so gentle and fun. He actually ASKED to come back. Highly recommend for kids!",
  },
  {
    name: "Bilal Raza",
    role: "Implant Patient",
    initials: "BR",
    color: "#1e293b",
    stars: 5,
    text: "Got two implants done. The procedure was painless and the implants look completely natural. Everyone thinks they're my real teeth. Exceptional work!",
  },
];

function StarRating({ animate }: { animate: boolean }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={animate ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          transition={{ delay: i * 0.08, duration: 0.3, type: "spring", stiffness: 300 }}
          className="text-yellow-400 text-xl"
        >
          ★
        </motion.span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [paused, next]);

  const variants = {
    enter: (dir: number) => ({ x: dir * 60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: -dir * 60, opacity: 0 }),
  };

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-3">Patient Stories</p>
          <h2 className="section-title text-3xl md:text-4xl mb-4">
            What Our Patients{" "}
            <span className="text-primary-brand">Say About Us</span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="bg-gradient-to-br from-surface-low to-white border border-outline/10 rounded-2xl p-8 md:p-12 shadow-modal"
              >
                {/* Quote mark */}
                <div className="text-6xl text-primary-brand/20 font-serif leading-none mb-4">&ldquo;</div>

                {/* Stars */}
                <StarRating animate={true} />

                {/* Text */}
                <p className="font-inter text-body-lg text-on-surface/75 mt-4 mb-8 leading-relaxed">
                  {testimonials[current].text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-sora font-bold text-sm shadow-card"
                    style={{ background: testimonials[current].color }}
                  >
                    {testimonials[current].initials}
                  </div>
                  <div>
                    <p className="font-sora font-semibold text-secondary-navy">
                      {testimonials[current].name}
                    </p>
                    <p className="font-inter text-label-sm text-on-surface/50">
                      {testimonials[current].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-outline/20 flex items-center justify-center text-on-surface/60 hover:border-primary-brand hover:text-primary transition-all duration-200 hover:shadow-teal"
              aria-label="Previous testimonial"
            >
              ←
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`rounded-full transition-all duration-300 ${i === current ? "w-6 h-2 bg-primary-brand" : "w-2 h-2 bg-outline/30 hover:bg-outline/60"}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-outline/20 flex items-center justify-center text-on-surface/60 hover:border-primary-brand hover:text-primary transition-all duration-200 hover:shadow-teal"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
