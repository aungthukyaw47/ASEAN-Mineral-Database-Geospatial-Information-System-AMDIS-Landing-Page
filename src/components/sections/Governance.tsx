"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { PARTNERS } from "@/data/features";
import { motion } from "framer-motion";
import { Building2, Handshake } from "lucide-react";

const TIMELINE = [
  { year: "2005", event: "ASEAN Minerals Cooperation framework established" },
  { year: "2010", event: "AMCAP strategic action plans adopted" },
  { year: "2015", event: "GSi geoinformation infrastructure expanded" },
  { year: "2020", event: "AMDIS portal enhanced with distributed databases" },
  { year: "Present", event: "Regional transparency and investment facilitation" },
];

export function Governance() {
  return (
    <section id="governance" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Institutional Framework"
          title="Governance & Partners"
          subtitle="AMDIS is developed under the ASEAN Minerals Cooperation framework to enhance regional cooperation, transparency, and sustainable mineral development."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {PARTNERS.map((partner, index) => (
            <motion.article
              key={partner.abbr}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-6 border border-slate-200 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 shrink-0 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-sm">
                  {partner.abbr}
                </div>
                <div>
                  <h3 className="font-bold text-dark-text text-sm leading-snug mb-2">
                    {partner.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary to-secondary p-8 text-white"
          >
            <Handshake className="w-12 h-12 text-accent-gold mb-4" aria-hidden />
            <h3 className="text-2xl font-bold mb-4">Cooperation Framework</h3>
            <p className="text-white/85 leading-relaxed">
              AMDIS operates within the ASEAN Minerals Cooperation Action Plan
              (AMCAP), coordinated through AMMin and ASOMM, with technical
              implementation by GSJ and CCOP under the GSi Project supported by
              JICA.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Building2 className="w-5 h-5 text-light-green" />
              <span className="text-sm font-medium">
                Geological Survey of Japan · CCOP · ASEAN Secretariat
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <h3 className="text-lg font-bold text-primary mb-6">
              Minerals Cooperation Timeline
            </h3>
            <div className="space-y-0 border-l-2 border-primary/20 ml-3">
              {TIMELINE.map((item) => (
                <div key={item.year} className="relative pl-8 pb-8 last:pb-0">
                  <div className="absolute left-0 top-1 w-3 h-3 -translate-x-[7px] rounded-full bg-primary ring-4 ring-primary/20" />
                  <span className="text-sm font-bold text-accent-gold">
                    {item.year}
                  </span>
                  <p className="mt-1 text-slate-600 text-sm">{item.event}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
