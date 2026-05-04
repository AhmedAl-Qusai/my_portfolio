"use client";

import { motion } from "framer-motion";
import { Locale } from "@/types";
import Container from "@/components/ui/Container";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";
import { FiTarget, FiZap, FiUsers, FiGlobe, FiShoppingCart, FiSmartphone, FiCheckCircle } from "react-icons/fi";

interface AboutSectionProps {
  locale: Locale;
  t: {
    about: {
      title: string;
      subtitle: string;
      bio: string;
      bio2: string;
      stat1_label: string;
      stat1_value: string;
      stat2_label: string;
      stat2_value: string;
      stat3_label: string;
      stat3_value: string;
      work_style_title: string;
      work_style: string;
      services_title: string;
      service1_title: string;
      service1_desc: string;
      service2_title: string;
      service2_desc: string;
      service3_title: string;
      service3_desc: string;
      why_title: string;
      why_desc: string;
    };
  };
}

const stats = (t: AboutSectionProps["t"]["about"]) => [
  { value: t.stat1_value, label: t.stat1_label, icon: FiTarget },
  { value: t.stat2_value, label: t.stat2_label, icon: FiZap },
  { value: t.stat3_value, label: t.stat3_label, icon: FiUsers },
];

const whyPoints = (locale: string) => locale === "ar" ? [
  "سرعة الاستجابة والتواصل الفعّال",
  "مرونة في التعامل مع التعديلات",
  "التزام كامل بالجودة والمواعيد",
  "كود نظيف، منظم، وقابل للتطوير",
  "دعم فني ومتابعة بعد التسليم",
  "توظيف حلول الذكاء الاصطناعي عند الحاجة",
] : [
  "Fast response & effective communication",
  "Flexible with revisions and requirements",
  "Full commitment to quality & deadlines",
  "Clean, organized, scalable code",
  "Technical support after project delivery",
  "AI-powered solutions when needed",
];

export default function AboutSection({ locale, t }: AboutSectionProps) {
  const ab = t.about;
  const isAr = locale === "ar";

  const services = [
    { icon: FiGlobe, title: ab.service1_title, desc: ab.service1_desc },
    { icon: FiShoppingCart, title: ab.service2_title, desc: ab.service2_desc },
    { icon: FiSmartphone, title: ab.service3_title, desc: ab.service3_desc },
  ];

  return (
    <SectionWrapper id="about">
      <Container>
        <SectionTitle title={ab.title} subtitle={ab.subtitle} />

        {/* Top grid: bio + profile */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Text */}
          <div className="space-y-6 order-2 lg:order-1">
            <p className="text-text-secondary leading-relaxed text-base lg:text-lg">
              {ab.bio}
            </p>
            <p className="text-text-secondary leading-relaxed text-base lg:text-lg">
              {ab.bio2}
            </p>

            {/* Work style highlight */}
            <div className="mt-8 p-5 rounded-xl glow-border bg-bg-card/40 border-l-2 border-l-accent-blue rtl:border-l-0 rtl:border-r-2 rtl:border-r-accent-blue">
              <h4 className="text-text-primary font-semibold mb-2 flex items-center gap-2">
                <FiZap className="text-accent-blue" size={16} />
                {ab.work_style_title}
              </h4>
              <p className="text-text-secondary text-sm leading-relaxed">
                {ab.work_style}
              </p>
            </div>
          </div>

          {/* Profile image + stats */}
          <div className="order-1 lg:order-2 flex flex-col items-center gap-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 w-full">
              {stats(ab).map(({ value, label, icon: Icon }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center p-4 rounded-2xl glow-border bg-bg-card/40 hover:border-accent-blue/50 transition-all duration-300 group"
                >
                  <Icon
                    size={18}
                    className="text-accent-blue mx-auto mb-2 group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="text-2xl font-display font-bold gradient-text mb-1">
                    {value}
                  </div>
                  <div className="text-xs text-text-muted leading-tight">
                    {label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Code-style decoration */}
            <div className="w-full p-5 rounded-xl bg-bg-secondary/60 border border-accent-blue/10 font-mono text-sm">
              <div className="text-text-muted mb-1">
                <span className="text-purple-400">const</span>{" "}
                <span className="text-accent-blue">developer</span>{" "}
                <span className="text-text-muted">= {"{"}</span>
              </div>
              <div className="ps-4 text-text-secondary space-y-1">
                <div>
                  <span className="text-green-400">name</span>:{" "}
                  <span className="text-yellow-300">&apos;Ahmed Al-Qusai&apos;</span>,
                </div>
                <div>
                  <span className="text-green-400">role</span>:{" "}
                  <span className="text-yellow-300">&apos;Full Stack Dev&apos;</span>,
                </div>
                <div>
                  <span className="text-green-400">stack</span>:{" "}
                  <span className="text-yellow-300">&apos;React / Next.js&apos;</span>,
                </div>
                <div>
                  <span className="text-green-400">available</span>:{" "}
                  <span className="text-accent-blue">true</span>,
                </div>
              </div>
              <div className="text-text-muted">{"}"}</div>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="mb-16">
          <h3 className="text-xl font-display font-bold text-text-primary mb-6 flex items-center gap-2">
            <span className="text-accent-blue font-mono text-base">//</span>
            {ab.services_title}
          </h3>
          <div className="grid sm:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-5 rounded-2xl glow-border bg-bg-card/40 hover:border-accent-blue/40 transition-all duration-300 group"
              >
                <div className="p-2.5 rounded-xl bg-accent-blue/10 border border-accent-blue/20 w-fit mb-4 group-hover:bg-accent-blue/20 transition-colors duration-300">
                  <Icon size={18} className="text-accent-blue" />
                </div>
                <h4 className="font-semibold text-text-primary text-sm mb-2">{title}</h4>
                <p className="text-text-muted text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why work with me */}
        <div className="p-6 rounded-2xl glow-border bg-bg-card/30">
          <h3 className="text-xl font-display font-bold text-text-primary mb-5 flex items-center gap-2">
            <span className="text-accent-blue font-mono text-base">//</span>
            {ab.why_title}
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed mb-5">{ab.why_desc}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {whyPoints(locale).map((point, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isAr ? 10 : -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-center gap-2.5 text-sm text-text-secondary"
              >
                <FiCheckCircle size={14} className="text-accent-blue shrink-0" />
                {point}
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
