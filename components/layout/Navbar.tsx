"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Locale } from "@/types";
import { NAV_ITEMS } from "@/constants";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { HiMenuAlt3, HiX } from "react-icons/hi";

interface NavbarProps {
  locale: Locale;
  t: {
    nav: {
      home: string;
      about: string;
      skills: string;
      projects: string;
      blog: string;
      contact: string;
    };
  };
}

export default function Navbar({ locale, t }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  const navLabels = [
    t.nav.home,
    t.nav.about,
    t.nav.skills,
    t.nav.projects,
    t.nav.blog,
    t.nav.contact,
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const switchLocale = () => {
    router.push(locale === "ar" ? "/en" : "/ar");
  };

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-bg-primary/80 backdrop-blur-xl border-b border-accent-blue/10 shadow-lg shadow-black/20"
          : "bg-transparent"
      )}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollTo("#home")}
            className="flex items-center gap-2 group"
          >
            <span className="text-accent-blue font-mono text-lg font-bold">&lt;</span>
            <span className="font-display font-bold text-text-primary text-lg tracking-tight group-hover:text-accent-glow transition-colors">
              AQ
            </span>
            <span className="text-accent-blue font-mono text-lg font-bold">/&gt;</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="relative px-4 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors duration-200 group"
              >
                <span className="font-mono text-accent-blue/40 text-xs me-1">
                  0{i + 1}.
                </span>
                {navLabels[i]}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-accent-blue group-hover:w-3/4 transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={switchLocale}
              className="px-3 py-1.5 rounded-lg border border-accent-blue/30 text-accent-blue text-sm font-mono hover:bg-accent-blue/10 hover:border-accent-blue/60 transition-all duration-200"
            >
              {locale === "ar" ? "EN" : "AR"}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden overflow-hidden bg-bg-secondary/95 backdrop-blur-xl border-b border-accent-blue/10"
          >
            <nav className="flex flex-col gap-1 p-4">
              {NAV_ITEMS.map((item, i) => (
                <button
                  key={item.href}
                  onClick={() => scrollTo(item.href)}
                  className="flex items-center gap-3 px-4 py-3 text-text-secondary hover:text-text-primary hover:bg-accent-blue/5 rounded-lg transition-all duration-200 text-start"
                >
                  <span className="font-mono text-accent-blue text-xs w-6">
                    0{i + 1}.
                  </span>
                  {navLabels[i]}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
