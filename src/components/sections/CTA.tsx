"use client";

import { Button } from "@/components/ui/Button";
import { AMDIS_PORTAL_URL } from "@/lib/constants";
import { motion } from "framer-motion";

export function CTA() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, #0B5D3B 0%, #15803D 50%, #065F46 100%)`,
        }}
      />
      <div className="absolute inset-0 gis-grid opacity-20" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-gold/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-light-green/20 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Explore ASEAN Mineral Intelligence
          </h2>
          <p className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl mx-auto">
            Access integrated geological and mineral resource information across
            Southeast Asia.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href={AMDIS_PORTAL_URL}
              variant="gold"
              external
              icon
              className="min-w-[220px]"
            >
              Launch AMDIS Portal
            </Button>
            <Button
              href="#members"
              variant="secondary"
              className="min-w-[220px]"
            >
              Explore ASEAN Minerals
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
