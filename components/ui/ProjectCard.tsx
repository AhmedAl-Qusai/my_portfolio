"use client";

import { motion } from "framer-motion";
import { Project } from "@/types";
import { Locale } from "@/types";
import { cn } from "@/lib/utils";
import { FiGithub, FiExternalLink, FiStar } from "react-icons/fi";

interface ProjectCardProps {
  project: Project;
  locale: Locale;
  t: {
    featured: string;
    view_github: string;
    view_live: string;
    tech_used: string;
  };
  index: number;
}

export default function ProjectCard({
  project,
  locale,
  t,
  index,
}: ProjectCardProps) {
  const title = locale === "ar" ? project.titleAr : project.titleEn;
  const description =
    locale === "ar" ? project.descriptionAr : project.descriptionEn;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className={cn(
        "relative group rounded-2xl p-6 glow-border bg-bg-card/50 backdrop-blur-sm overflow-hidden",
        "transition-all duration-300 hover:border-accent-blue/50 hover:shadow-xl hover:shadow-accent-blue/10"
      )}
    >
      {/* Gradient top bar */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent-blue/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Background glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            {project.featured && (
              <span className="inline-flex items-center gap-1 text-xs text-accent-blue font-mono mb-2">
                <FiStar size={10} className="fill-accent-blue" />
                {t.featured}
              </span>
            )}
            <h3 className="text-lg font-bold text-text-primary leading-tight">
              {title}
            </h3>
          </div>

          {/* Links */}
          <div className="flex items-center gap-2 shrink-0">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-text-muted hover:text-accent-blue hover:bg-accent-blue/10 transition-all duration-200"
                aria-label="GitHub"
              >
                <FiGithub size={16} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-text-muted hover:text-accent-blue hover:bg-accent-blue/10 transition-all duration-200"
                aria-label="Live Preview"
              >
                <FiExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-text-secondary text-sm leading-relaxed mb-6">
          {description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-mono text-accent-blue bg-accent-blue/10 border border-accent-blue/20 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
