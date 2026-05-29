"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT_CARDS } from "@/data/features";
import { motion } from "framer-motion";
import { Database, Globe2, Layers } from "lucide-react";

const DECOR_ICONS = [Globe2, Database, Layers];

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-primary/5 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          eyebrow="About AMDIS"
          title="Regional Mineral Intelligence for Southeast Asia"
          subtitle="A centralized gateway promoting investment transparency and sustainable mineral development across ASEAN."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg text-slate-700 leading-relaxed">
              The{" "}
              <strong className="text-primary">
                ASEAN Mineral Database and Geospatial Information System (AMDIS)
              </strong>{" "}
              is a centralized, region-wide web portal designed to promote
              investment and transparency in the Southeast Asian mining sector.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              It integrates geospatial data and mineral resource information
              provided by individual ASEAN Member States into a unified
              distributed database.
            </p>

            <div className="flex gap-4 pt-4">
              {DECOR_ICONS.map((Icon, i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary"
                >
                  <Icon className="w-6 h-6" aria-hidden />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <p className="text-sm font-medium text-light-green uppercase tracking-wider">
                Geospatial Intelligence
              </p>
              <p className="text-xl font-bold mt-1">
                Unified ASEAN Mineral Resource Database
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {ABOUT_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass-card glow-border rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-5">
                  <Icon className="w-7 h-7 text-white" aria-hidden />
                </div>
                <h3 className="text-xl font-bold text-dark-text mb-3">
                  {card.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
