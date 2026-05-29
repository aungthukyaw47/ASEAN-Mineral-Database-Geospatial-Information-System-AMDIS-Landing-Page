"use client";

import { Button } from "@/components/ui/Button";
import { AMDIS_PORTAL_URL } from "@/lib/constants";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

/** Floating particle for hero background */
function Particle({ delay, x, y }: { delay: number; x: string; y: string }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-light-green/40"
      style={{ left: x, top: y }}
      animate={{
        y: [0, -30, 0],
        opacity: [0.2, 0.8, 0.2],
      }}
      transition={{
        duration: 4 + delay,
        repeat: Infinity,
        delay,
      }}
    />
  );
}

export function Hero() {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    delay: i * 0.3,
    x: `${(i * 17) % 100}%`,
    y: `${(i * 23) % 100}%`,
  }));

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Satellite / geological background */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(11,93,59,0.92) 0%, rgba(8,74,47,0.88) 40%, rgba(21,128,61,0.85) 100%),
            url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80')`,
        }}
      />

      {/* GIS grid overlay */}
      <div className="absolute inset-0 gis-grid opacity-60" />

      {/* Contour lines SVG */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20 contour-animate pointer-events-none"
        aria-hidden
      >
        <defs>
          <pattern
            id="contours"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 60 Q30 30 60 60 T120 60"
              fill="none"
              stroke="#22C55E"
              strokeWidth="0.5"
            />
            <path
              d="M0 90 Q40 50 80 90 T160 90"
              fill="none"
              stroke="#D4A017"
              strokeWidth="0.3"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#contours)" />
      </svg>

      {/* Particles */}
      {particles.map((p, i) => (
        <Particle key={i} {...p} />
      ))}

      {/* Dynamic lighting */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-light-green/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-gold/15 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider uppercase text-light-green bg-white/10 rounded-full border border-white/20 backdrop-blur-sm">
            ASEAN Regional Geospatial Portal
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-5xl mx-auto">
            ASEAN Mineral Database &amp; Geospatial Information System
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/85 max-w-3xl mx-auto leading-relaxed">
            A Regional Platform for Mineral Resource Information, Geospatial
            Intelligence, and Sustainable Investment Across Southeast Asia
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href={AMDIS_PORTAL_URL}
              variant="gold"
              external
              icon
            >
              Enter AMDIS Portal
            </Button>
            <Button href="#about" variant="secondary">
              Learn More
            </Button>
          </div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors"
          aria-label="Scroll to about section"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ChevronDown className="w-8 h-8" />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}
