"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatProps {
  end: number;
  suffix: string;
  label: string;
  icon: string;
  duration?: number;
}

function AnimatedStat({ end, suffix, label, icon, duration = 2000 }: StatProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center gap-2 text-center px-4"
    >
      <span className="text-3xl mb-1">{icon}</span>
      <div className="font-sora font-bold text-4xl md:text-5xl text-secondary-navy">
        {count.toLocaleString()}
        <span className="text-primary-brand">{suffix}</span>
      </div>
      <p className="font-inter text-body-md text-on-surface/60">{label}</p>
    </motion.div>
  );
}

const stats: StatProps[] = [
  { end: 1200, suffix: "+", label: "Happy Patients", icon: "😊" },
  { end: 8, suffix: "+", label: "Years of Experience", icon: "🏆" },
  { end: 5000, suffix: "+", label: "Procedures Completed", icon: "🦷" },
  { end: 99, suffix: "%", label: "Patient Satisfaction", icon: "⭐" },
];

export default function TrustBar() {
  return (
    <section className="py-16 px-5 md:px-16 bg-white border-y border-outline/10">
      <div className="container-max">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-outline/10">
          {stats.map((s) => (
            <AnimatedStat key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
