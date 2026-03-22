"use client";
import { Project } from "@/data/projects";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Clock } from "lucide-react";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.02,
        boxShadow: "0 0 30px rgba(255, 107, 43, 0.15)",
      }}
      className="group relative flex flex-col justify-between p-6 bg-card rounded-xl border border-border border-opacity-50 hover:border-primary/50 transition-all duration-300"
      style={{ boxShadow: "0 0 0 rgba(255, 107, 43, 0)" }}
    >
      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none" />

      {/* Coming Soon ribbon */}
      {project.comingSoon && (
        <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface border border-border text-textSecondary text-xs font-medium">
          <Clock size={11} />
          Coming Soon
        </div>
      )}

      <div>
        {/* Tag */}
        <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold text-primary bg-primary/10 rounded-full border border-primary/20 backdrop-blur-sm">
          {project.tag}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold mb-2 text-textPrimary font-heading group-hover:text-primary transition-colors pr-20">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-textSecondary mb-6 line-clamp-3">
          {project.description}
        </p>
      </div>

      <div>
        {/* Stack pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs font-medium bg-surface text-textSecondary border border-primary/20 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4">
          {project.comingSoon ? (
            <span className="text-sm text-textSecondary/50 italic select-none">
              Links available after build
            </span>
          ) : (
            <>
              {project.githubUrl && project.githubUrl !== "#" && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm font-medium text-textSecondary hover:text-white transition-colors"
                >
                  <Github size={15} />
                  GitHub
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {project.liveUrl && project.liveUrl !== "#" && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm font-medium text-primary hover:text-secondary transition-colors"
                >
                  Live Demo
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}




// What Changed
//
// comingSoon = true cards:
// ─────────────────────────────────────────────
// → "Coming Soon" badge top right
//    with clock icon
// → Links replaced with italic
//    "Links available after build"
// → No broken # links anywhere

// comingSoon = false (AI for Bharat):
// ─────────────────────────────────────────────
// → GitHub icon added next to text
// → Live Demo in orange (stands out)
// → Points to saksham-ai.online
// → No dummy # links shown

// Both:
// ─────────────────────────────────────────────
// → Title gets pr-20 padding so it
//   doesn't overlap Coming Soon badge