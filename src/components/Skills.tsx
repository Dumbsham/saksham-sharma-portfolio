"use client";
import { motion } from "framer-motion";
import { categories, tickerSkills } from "@/data/skills";
import * as LucideIcons from "lucide-react";

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-surface/30 relative z-10 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl mb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold font-heading mb-4 inline-block relative">
            My Arsenal
            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary rounded-full" />
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const Icon = (LucideIcons as any)[cat.iconName] || LucideIcons.Terminal;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-card p-6 rounded-xl border border-border group hover:border-primary/50 transition-colors"
                whileHover={{
                  boxShadow: "0 0 25px rgba(255, 107, 43, 0.15)",
                }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-textPrimary font-heading">
                    {cat.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 text-xs font-medium bg-surface text-textSecondary rounded-md border border-border group-hover:border-primary/20 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Infinite scrolling ticker */}
      <div className="relative w-full overflow-hidden flex flex-col gap-4 py-8 bg-card/50 border-y border-border">
        {/* Top Fade masks */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        
        {/* Row 1 (Left to Right) */}
        <div className="flex w-[200%] animate-scroll-left">
          <div className="flex gap-4 px-2 w-1/2 justify-around">
            {tickerSkills.map((skill, i) => (
              <span key={i} className="px-6 py-3 rounded-full bg-surface border border-primary/20 text-primary font-bold whitespace-nowrap">
                {skill}
              </span>
            ))}
          </div>
          <div className="flex gap-4 px-2 w-1/2 justify-around">
            {tickerSkills.map((skill, i) => (
              <span key={`dup-${i}`} className="px-6 py-3 rounded-full bg-surface border border-primary/20 text-primary font-bold whitespace-nowrap">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Row 2 (Right to Left) */}
        <div className="flex w-[200%] animate-scroll-right">
          <div className="flex gap-4 px-2 w-1/2 justify-around">
            {[...tickerSkills].reverse().map((skill, i) => (
              <span key={i} className="px-6 py-3 rounded-full bg-surface border border-primary/20 text-primary font-bold whitespace-nowrap">
                {skill}
              </span>
            ))}
          </div>
          <div className="flex gap-4 px-2 w-1/2 justify-around">
            {[...tickerSkills].reverse().map((skill, i) => (
              <span key={`dup2-${i}`} className="px-6 py-3 rounded-full bg-surface border border-primary/20 text-primary font-bold whitespace-nowrap">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
