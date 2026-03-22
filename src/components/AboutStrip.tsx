"use client";
import { motion } from "framer-motion";

export default function AboutStrip() {
  const stats = [
    { title: "3+", desc: "Projects Built" },
    { title: "500+", desc: "LinkedIn Followers" },
    { title: "Top Innovator", desc: "AI for Bharat Hackathon" },
  ];

  return (
    <section className="w-full py-12 border-y border-border bg-surface/50 backdrop-blur-md relative z-10" id="about">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-colors group"
              style={{
                boxShadow: "0 0 0 rgba(255, 107, 43, 0)",
              }}
              whileHover={{
                boxShadow: "0 0 20px rgba(255, 107, 43, 0.2)",
              }}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-primary font-heading mb-2 group-hover:scale-110 transition-transform">
                {stat.title}
              </h3>
              <p className="text-sm text-textSecondary font-medium text-center">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
