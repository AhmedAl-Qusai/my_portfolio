import { Locale } from "@/types";
import { getTranslations } from "@/lib/translations";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";
import BlogSection from "@/components/sections/BlogSection";
import Footer from "@/components/layout/Footer";

export default function LocalePage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  const t = getTranslations(locale);

  return (
    <main className="relative min-h-screen bg-bg-primary overflow-hidden noise">
      {/* Background grid */}
      <div className="fixed inset-0 bg-grid opacity-100 pointer-events-none" />

      {/* Ambient orbs */}
      <div className="fixed top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none orb-animate" />
      <div className="fixed bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-600/5 blur-[100px] pointer-events-none" style={{ animationDelay: "4s" }} />

      <Navbar locale={locale} t={t} />

      <div className="relative z-10">
        <HeroSection locale={locale} t={t} />
        <AboutSection locale={locale} t={t} />
        <SkillsSection locale={locale} t={t} />
        <ProjectsSection locale={locale} t={t} />
        <ExperienceSection locale={locale} t={t} />
        <BlogSection locale={locale} />
        <ContactSection locale={locale} t={t} />
        <Footer locale={locale} t={t} />
      </div>
    </main>
  );
}
