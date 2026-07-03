"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface SliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  caseTitle: string;
  caseDesc: string;
}

function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "Before",
  afterLabel = "After",
  caseTitle,
  caseDesc,
}: SliderProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const getPosition = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return;
      getPosition(e.clientX);
    },
    [isDragging, getPosition]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      getPosition(e.touches[0].clientX);
    },
    [getPosition]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col gap-4"
    >
      {/* Slider container */}
      <div
        ref={containerRef}
        className="relative h-72 md:h-96 rounded-2xl overflow-hidden cursor-ew-resize shadow-modal select-none"
        onMouseMove={handleMouseMove}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchMove={handleTouchMove}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
      >
        {/* AFTER — base layer (full width) */}
        <div className="absolute inset-0">
          <Image
            src={afterSrc}
            alt={`${caseTitle} — After treatment`}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 400px"
          />
          {/* After label */}
          <div className="absolute top-3 right-3 bg-primary text-white font-inter font-semibold text-label-sm px-3 py-1 rounded-full shadow-card">
            ✨ {afterLabel}
          </div>
        </div>

        {/* BEFORE — clipped layer revealed from the left */}
        <div
          className="absolute inset-0 will-change-auto"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={`${caseTitle} — Before treatment`}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 400px"
          />
          {/* Before label */}
          <div className="absolute top-3 left-3 bg-secondary-navy text-white font-inter font-semibold text-label-sm px-3 py-1 rounded-full shadow-card">
            {beforeLabel}
          </div>
        </div>

        {/* Divider handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          {/* Circle handle */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full shadow-modal flex items-center justify-center border-2 border-primary-brand">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-primary"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                d="M8 12H16M8 12L11 9M8 12L11 15M16 12L13 9M16 12L13 15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Drag hint overlay */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-sm text-white text-xs font-inter px-3 py-1 rounded-full pointer-events-none">
          ← Drag to compare →
        </div>
      </div>

      {/* Caption */}
      <div className="text-center">
        <h3 className="font-sora font-semibold text-secondary-navy text-lg">
          {caseTitle}
        </h3>
        <p className="font-inter text-label-md text-on-surface/60 mt-1">
          {caseDesc}
        </p>
      </div>
    </motion.div>
  );
}

const cases: SliderProps[] = [
  {
    caseTitle: "Complete Smile Whitening",
    caseDesc: "Professional whitening — 8 shades brighter in one session",
    beforeSrc: "/images/before-1.jpg",
    afterSrc: "/images/after-1.jpg",
    beforeLabel: "Before",
    afterLabel: "After",
  },
  {
    caseTitle: "Orthodontic Transformation",
    caseDesc: "18-month aligner treatment — straightened & aligned",
    beforeSrc: "/images/before-2.jpg",
    afterSrc: "/images/after-2.jpg",
    beforeLabel: "Before",
    afterLabel: "After",
  },
  {
    caseTitle: "Composite Veneer Case",
    caseDesc: "Chipped teeth restored with natural-looking bonding",
    beforeSrc: "/images/before-3.jpg",
    afterSrc: "/images/after-3.jpg",
    beforeLabel: "Before",
    afterLabel: "After",
  },
];

export default function BeforeAfter() {
  return (
    <section id="gallery" className="section-padding bg-surface-low">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <p className="section-label mb-3">Results Gallery</p>
          <h2 className="section-title text-3xl md:text-4xl mb-4">
            Real Results,{" "}
            <span className="text-primary-brand">Real Patients</span>
          </h2>
          <p className="font-inter text-body-md text-on-surface/60">
            Drag the slider to see the transformation. Every smile tells a
            story of renewed confidence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <BeforeAfterSlider key={i} {...c} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="font-inter text-label-sm text-on-surface/40 italic mb-4">
            * Results may vary. Photos shown with patient consent.
          </p>
          <a
            href="https://wa.me/923001234567?text=Hi%2C+I%27d+like+to+see+more+before%2Fafter+results+and+book+a+consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Get Your Own Transformation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
