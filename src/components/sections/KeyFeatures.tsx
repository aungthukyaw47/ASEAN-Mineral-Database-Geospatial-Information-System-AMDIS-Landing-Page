"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { KEY_FEATURES } from "@/data/features";
import { motion } from "framer-motion";

export function KeyFeatures() {
  return (
    <section
      id="features"
      className="py-20 md:py-28 bg-gradient-to-b from-background to-white relative overflow-hidden"
    >
      <div className="absolute inset-0 gis-grid opacity-40" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          eyebrow="Platform Capabilities"
          title="Key Features of AMDIS"
          subtitle="Comprehensive tools for geological mapping, investment support, and regional mineral intelligence."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {KEY_FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl p-6 bg-white border border-transparent hover:border-light-green/30 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(34,197,94,0.08) 0%, rgba(212,160,23,0.05) 100%)",
                  }}
                />
                <div
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-light-green to-accent-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"
                />

                <div className="relative">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
                    <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-dark-text mb-2 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
