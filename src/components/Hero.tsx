"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import TypewriterText from "./TypewriterText";
import { Github, Linkedin, Mail } from "lucide-react";

const ParticleField = dynamic(() => import("./ParticleField"), { ssr: false });

export default function Hero() {
  const titles = [
    "LLM Fine-tuning Engineer",
    "RAG Pipeline Builder",
    "Open Source Contributor",
    "Engineering Intelligence",
  ];

  return (
    <section className="relative w-full h-screen flex items-center justify-start overflow-hidden pt-20">
      <ParticleField />
      
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 mix-blend-screen animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-secondary/10 rounded-full blur-[150px] -z-10 mix-blend-screen" />

      <div className="container mx-auto px-6 max-w-6xl z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-surface border border-border">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-textSecondary">
              Available for Internships
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 font-heading">
            Building the future <br />
            with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">AI & LLMs</span>
          </h1>

          <div className="h-8 mb-6">
            <h2 className="text-xl md:text-2xl font-heading text-textSecondary">
              <TypewriterText texts={titles} />
            </h2>
          </div>

          <p className="text-base md:text-lg text-textSecondary mb-10 max-w-xl leading-relaxed">
            I build production-grade AI systems — fine-tuning LLMs, designing
            RAG pipelines, and deploying them to the real world. Currently seeking
            ML/AI internships.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <a
              href="#projects"
              className="px-8 py-3 bg-primary text-background font-bold rounded-md shadow-[0_0_20px_rgba(255,107,43,0.4)] hover:shadow-[0_0_30px_rgba(255,107,43,0.6)] transition-all hover:-translate-y-1"
            >
              View My Projects
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              className="px-8 py-3 bg-transparent text-primary font-bold border-2 border-primary rounded-md hover:bg-primary/10 transition-all hover:-translate-y-1"
            >
              Download Resume
            </a>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/Dumbsham"
              target="_blank"
              rel="noopener noreferrer"
              className="text-textSecondary hover:text-primary transition-colors hover:scale-110 drop-shadow-none hover:drop-shadow-[0_0_10px_rgba(255,107,43,0.8)]"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://linkedin.com/in/saksham14sharma"
              target="_blank"
              rel="noopener noreferrer"
              className="text-textSecondary hover:text-primary transition-colors hover:scale-110 drop-shadow-none hover:drop-shadow-[0_0_10px_rgba(255,107,43,0.8)]"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="mailto:sakshamnoida37@gmail.com"
              className="text-textSecondary hover:text-primary transition-colors hover:scale-110 drop-shadow-none hover:drop-shadow-[0_0_10px_rgba(255,107,43,0.8)]"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
