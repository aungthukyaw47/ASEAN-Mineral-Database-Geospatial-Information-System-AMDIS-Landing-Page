"use client";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  EXPLORATION_ACTIVITY,
  INVESTMENT_TRENDS,
  MINERAL_DISTRIBUTION,
} from "@/data/charts";
import { STATISTICS } from "@/data/features";
import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function Statistics() {
  return (
    <section
      id="statistics"
      className="py-20 md:py-28 bg-primary-dark text-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-light-green/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          light
          eyebrow="Regional Data Overview"
          title="Mineral Data Statistics"
          subtitle="Aggregated indicators reflecting the scale and scope of ASEAN mineral geospatial cooperation."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {STATISTICS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-card-dark rounded-xl p-5 text-center border border-white/10"
            >
              <p className="text-2xl md:text-3xl font-bold text-light-green">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-xs md:text-sm text-white/70 leading-snug">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card-dark rounded-2xl p-6 border border-white/10"
          >
            <h3 className="font-semibold text-accent-gold mb-4 text-sm uppercase tracking-wider">
              Mineral Resource Distribution
            </h3>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MINERAL_DISTRIBUTION}
                    dataKey="share"
                    nameKey="mineral"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={2}
                  >
                    {MINERAL_DISTRIBUTION.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "#0B5D3B",
                      border: "none",
                      borderRadius: 8,
                      color: "#fff",
                    }}
                    formatter={(value: number) => [`${value}%`, "Share"]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="flex flex-wrap gap-2 mt-2 justify-center">
              {MINERAL_DISTRIBUTION.map((m) => (
                <li
                  key={m.mineral}
                  className="flex items-center gap-1.5 text-xs text-white/70"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: m.fill }}
                  />
                  {m.mineral}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card-dark rounded-2xl p-6 border border-white/10"
          >
            <h3 className="font-semibold text-accent-gold mb-4 text-sm uppercase tracking-wider">
              ASEAN Exploration Activity
            </h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={EXPLORATION_ACTIVITY}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff15" />
                  <XAxis dataKey="year" stroke="#ffffff80" fontSize={12} />
                  <YAxis stroke="#ffffff80" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      background: "#0B5D3B",
                      border: "none",
                      borderRadius: 8,
                    }}
                  />
                  <Bar
                    dataKey="projects"
                    fill="#22C55E"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card-dark rounded-2xl p-6 border border-white/10"
          >
            <h3 className="font-semibold text-accent-gold mb-4 text-sm uppercase tracking-wider">
              Mining Investment Trends (USD B)
            </h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={INVESTMENT_TRENDS}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff15" />
                  <XAxis dataKey="year" stroke="#ffffff80" fontSize={12} />
                  <YAxis stroke="#ffffff80" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      background: "#0B5D3B",
                      border: "none",
                      borderRadius: 8,
                    }}
                    formatter={(v: number) => [`$${v}B`, "Investment"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#D4A017"
                    strokeWidth={3}
                    dot={{ fill: "#D4A017", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
