"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { INVESTMENT_POINTS } from "@/data/features";
import { motion } from "framer-motion";
import { ArrowRight, Gem, Pickaxe, Sprout } from "lucide-react";

const INFOGRAPHICS = [
  { icon: Pickaxe, label: "Exploration", value: "320+", unit: "Active Projects" },
  { icon: Gem, label: "Resources", value: "2,400+", unit: "Datasets" },
  { icon: Sprout, label: "Sustainability", value: "100%", unit: "ASEAN Coverage" },
];

export function Investment() {
  return (
    <section
      id="investment"
      className="py-20 md:py-28 bg-background relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-5 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&q=80')`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          eyebrow="Regional Development"
          title="Investment & Sustainable Development"
          subtitle="Supporting transparent mineral investment and responsible resource development across ASEAN."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-4">
            {INVESTMENT_POINTS.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex gap-4 p-5 rounded-xl bg-white shadow-md border border-slate-100 hover:border-light-green/40 hover:shadow-lg transition-all group"
              >
                <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <ArrowRight className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="font-bold text-dark-text mb-1">
                    {point.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-3 gap-4 mb-6">
              {INFOGRAPHICS.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 3,
                      delay: i * 0.4,
                    }}
                    className="glass-card rounded-xl p-4 text-center shadow-lg"
                  >
                    <Icon className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-2xl font-bold text-primary">
                      {item.value}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{item.unit}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1605276374101-dee6a5fedfe3?w=900&q=80')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/90 via-primary/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-accent-gold text-sm font-semibold uppercase tracking-wider">
                  GIS Intelligence
                </p>
                <p className="text-white text-xl font-bold mt-1">
                  Regional Mineral Potential Assessment
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
