"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ASEAN_COUNTRIES } from "@/data/countries";
import { motion } from "framer-motion";
import Image from "next/image";

export function MemberCountries() {
  return (
    <section id="members" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="ASEAN Member States"
          title="Mineral Resources Across Southeast Asia"
          subtitle="Ten member nations contributing geological and mineral data to the regional AMDIS platform."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {ASEAN_COUNTRIES.map((country, index) => (
            <motion.article
              key={country.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glow-border group relative rounded-2xl p-6 bg-background border border-slate-200/80 shadow-md hover:shadow-xl hover:border-light-green/50 transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-light-green/0 group-hover:from-primary/5 group-hover:to-light-green/10 transition-all duration-300 pointer-events-none" />

              <div className="relative">
                <div className="relative w-full aspect-[3/2] rounded-lg overflow-hidden mb-4 shadow-inner ring-1 ring-slate-200">
                  <Image
                    src={country.flagUrl}
                    alt={`Flag of ${country.name}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 200px"
                  />
                </div>

                <h3 className="text-lg font-bold text-dark-text mb-2">
                  {country.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {country.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
