"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Locale } from "@/types";
import { SOCIAL_LINKS } from "@/constants";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { FiGithub, FiArrowDown } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

interface HeroSectionProps {
  locale: Locale;
  t: {
    hero: {
      greeting: string;
      name: string;
      role: string;
      description: string;
      cta_work: string;
      cta_contact: string;
      scroll: string;
    };
  };
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: "easeOut" },
  }),
};

export default function HeroSection({ locale, t }: HeroSectionProps) {
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-20"
    >
      {/* Hero gradient */}
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />

      {/* Decorative circle */}
      <div className="absolute top-1/2 right-[-5%] -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-accent-blue/5 hidden lg:block" />
      <div className="absolute top-1/2 right-[-5%] -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-accent-blue/8 hidden lg:block" />
      <div className="absolute top-1/2 right-[2%] -translate-y-1/2 w-[200px] h-[200px] rounded-full bg-accent-blue/5 blur-xl hidden lg:block animate-pulse-slow" />
      {/* Profile image in hero circle */}
      <div className="absolute top-1/2 right-[-3%] -translate-y-1/2 w-[300px] h-[300px] rounded-full overflow-hidden border-2 border-accent-blue/40 shadow-lg shadow-accent-blue/20 hidden lg:block z-10">
        <Image
          src="/profile.webp"
          alt="Ahmed Al-Qusai"
          fill
          className="object-cover object-top"
          priority
        />
      </div>

      <Container className="relative z-10 flex flex-col items-center lg:block">
        {/* Mobile Profile Image */}
        <div className="lg:hidden flex justify-center mb-8 relative z-10 w-full mt-10">
          <div className="relative w-[180px] h-[180px]">
            <div className="absolute inset-[-40px] rounded-full border border-accent-blue/5" />
            <div className="absolute inset-[-20px] rounded-full border border-accent-blue/8" />
            <div className="absolute inset-0 rounded-full bg-accent-blue/5 blur-xl animate-pulse-slow" />
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-accent-blue/40 shadow-lg shadow-accent-blue/20 z-10">
              <Image
                src="/profile.webp"
                alt="Ahmed Al-Qusai"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>
        <div className="max-w-3xl flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Greeting */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex items-center justify-center lg:justify-start gap-3 mb-6 w-full"
          >
            <span className="font-mono text-accent-blue text-sm tracking-widest">
              &gt; Hello, World!
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-accent-blue/30 to-transparent max-w-[120px]" />
          </motion.div>

          {/* Greeting line */}
          <motion.p
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-text-secondary text-xl lg:text-2xl mb-2"
          >
            {t.hero.greeting}
          </motion.p>

          {/* Name */}
          <motion.h1
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-5xl lg:text-7xl font-display font-bold mb-4 leading-tight"
          >
            <span className="gradient-text">{t.hero.name}</span>
          </motion.h1>

          {/* Role */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex items-center justify-center lg:justify-start gap-3 mb-8 w-full"
          >
            <span className="text-accent-blue font-mono text-lg">//</span>
            <span className="text-text-secondary text-xl lg:text-2xl font-mono">
              {t.hero.role}
            </span>
            <span className="w-3 h-5 bg-accent-blue cursor-blink inline-block rounded-sm" />
          </motion.div>

          {/* Description */}
          <motion.p
            custom={4}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-text-secondary text-base lg:text-lg leading-relaxed max-w-2xl mb-10"
          >
            {t.hero.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={5}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex flex-wrap justify-center lg:justify-start items-center gap-4 w-full"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() =>
                document
                  .querySelector("#projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {t.hero.cta_work}
            </Button>
            <Button
              variant="outline"
              size="lg"
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp size={16} />
              {t.hero.cta_contact}
            </Button>

            {/* GitHub link */}
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-text-muted hover:text-accent-blue transition-colors duration-200 text-sm"
            >
              <FiGithub size={18} />
              GitHub
            </a>
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        onClick={scrollToAbout}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted hover:text-accent-blue transition-colors group"
      >
        <span className="text-xs font-mono tracking-widest">{t.hero.scroll}</span>
        <FiArrowDown
          size={16}
          className="animate-bounce group-hover:text-accent-blue"
        />
      </motion.button>
    </section>
  );
}
