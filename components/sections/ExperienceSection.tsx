"use client";

import { motion } from "framer-motion";
import { Locale } from "@/types";
import Container from "@/components/ui/Container";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";
import { FiBriefcase, FiBook } from "react-icons/fi";

interface ExperienceSectionProps {
  locale: Locale;
  t: {
    experience: {
      title: string;
      subtitle: string;
      freelance_title: string;
      freelance_period: string;
      freelance_desc: string;
      internship_title: string;
      internship_period: string;
      internship_desc: string;
    };
    education: {
      title: string;
      subtitle: string;
      degree_title: string;
      degree_desc: string;
      certs_title: string;
      certs_desc: string;
    };
  };
}

interface TimelineItem {
  icon: React.ElementType;
  title: string;
  period?: string;
  description: string;
  iconColor: string;
}

export default function ExperienceSection({ locale, t }: ExperienceSectionProps) {
  const ex = t.experience;
  const ed = t.education;

  const columns: { heading: string; headingIcon: React.ElementType; items: TimelineItem[] }[] = [
    {
      heading: ex.title,
      headingIcon: FiBriefcase,
      items: [
        {
          icon: FiBriefcase,
          title: ex.freelance_title,
          period: ex.freelance_period,
          description: ex.freelance_desc,
          iconColor: "text-accent-blue",
        },
        {
          icon: FiBriefcase,
          title: ex.internship_title,
          period: ex.internship_period,
          description: ex.internship_desc,
          iconColor: "text-green-400",
        },
      ],
    },
    {
      heading: ed.title,
      headingIcon: FiBook,
      items: [
        {
          icon: FiBook,
          title: ed.degree_title,
          description: ed.degree_desc,
          iconColor: "text-purple-400",
        },
        {
          icon: FiBook,
          title: ed.certs_title,
          description: ed.certs_desc,
          iconColor: "text-green-400",
        },
      ],
    },
  ];

  return (
    <SectionWrapper id="experience" className="bg-bg-secondary/30">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12">
          {columns.map((col) => (
            <div key={col.heading}>
              {/* Column header */}
              <div className="flex items-center gap-3 mb-8">
                <col.headingIcon size={20} className="text-accent-blue" />
                <h2 className="text-2xl font-display font-bold text-text-primary">
                  {col.heading}
                </h2>
              </div>

              {/* Timeline */}
              <div className="space-y-6 relative">
                {/* Vertical line */}
                <div className="absolute start-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent-blue/40 via-accent-blue/20 to-transparent" />

                {col.items.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: locale === "ar" ? 20 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex gap-6 ps-12 relative"
                  >
                    {/* Dot */}
                    <div className="absolute start-2.5 top-1.5 w-3 h-3 rounded-full border-2 border-accent-blue bg-bg-primary" />

                    <div className="flex-1 p-5 rounded-xl glow-border bg-bg-card/40 hover:border-accent-blue/40 transition-all duration-300">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="font-semibold text-text-primary text-sm leading-snug">
                          {item.title}
                        </h3>
                        {item.period && (
                          <span className="text-xs font-mono text-accent-blue shrink-0 bg-accent-blue/10 px-2 py-1 rounded-full">
                            {item.period}
                          </span>
                        )}
                      </div>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
