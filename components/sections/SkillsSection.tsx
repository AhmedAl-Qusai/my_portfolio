"use client";

import { motion } from "framer-motion";
import { Locale } from "@/types";
import { SKILLS } from "@/constants";
import Container from "@/components/ui/Container";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";
import { FiCode, FiServer, FiCpu, FiDatabase, FiTool, FiCloud } from "react-icons/fi";

interface SkillsSectionProps {
  locale: Locale;
  t: {
    skills: {
      title: string;
      subtitle: string;
      frontend: string;
      backend: string;
      languages: string;
      databases: string;
      deployment: string;
      tools: string;
    };
  };
}

const categoryConfig = {
  frontend: { icon: FiCode, color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/20" },
  backend: { icon: FiServer, color: "text-green-400", bg: "bg-green-400/10 border-green-400/20" },
  languages: { icon: FiCpu, color: "text-purple-400", bg: "bg-purple-400/10 border-purple-400/20" },
  databases: { icon: FiDatabase, color: "text-yellow-400", bg: "bg-yellow-400/10 border-yellow-400/20" },
  deployment: { icon: FiCloud, color: "text-cyan-400", bg: "bg-cyan-400/10 border-cyan-400/20" },
  tools: { icon: FiTool, color: "text-red-400", bg: "bg-red-400/10 border-red-400/20" },
};

export default function SkillsSection({ locale, t }: SkillsSectionProps) {
  const sk = t.skills;

  const categories = [
    { key: "frontend" as const, label: sk.frontend },
    { key: "backend" as const, label: sk.backend },
    { key: "languages" as const, label: sk.languages },
    { key: "databases" as const, label: sk.databases },
    { key: "deployment" as const, label: sk.deployment },
    { key: "tools" as const, label: sk.tools },
  ];

  return (
    <SectionWrapper id="skills" className="bg-bg-secondary/30">
      <Container>
        <SectionTitle title={sk.title} subtitle={sk.subtitle} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map(({ key, label }, catIndex) => {
            const config = categoryConfig[key];
            const Icon = config.icon;
            const categorySkills = SKILLS.filter((s) => s.category === key);

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.08 }}
                className="p-6 rounded-2xl glow-border bg-bg-card/40 hover:border-accent-blue/40 transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2 rounded-lg ${config.bg} border`}>
                    <Icon size={16} className={config.color} />
                  </div>
                  <h3 className="font-semibold text-text-primary text-sm">
                    {label}
                  </h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill, i) => (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: catIndex * 0.08 + i * 0.05,
                      }}
                      className={`skill-tag px-3 py-1.5 text-xs font-mono rounded-lg border cursor-default ${config.bg} ${config.color}`}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </SectionWrapper>
  );
}
