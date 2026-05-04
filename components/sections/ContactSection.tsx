"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Locale } from "@/types";
import { SOCIAL_LINKS } from "@/constants";
import Container from "@/components/ui/Container";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import { FiGithub, FiSend, FiCheck } from "react-icons/fi";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

interface ContactSectionProps {
  locale: Locale;
  t: {
    contact: {
      title: string;
      subtitle: string;
      name_label: string;
      name_placeholder: string;
      email_label: string;
      email_placeholder: string;
      message_label: string;
      message_placeholder: string;
      send_btn: string;
      social_title: string;
    };
  };
}

const socials = [
  { href: SOCIAL_LINKS.github, icon: FiGithub, label: "GitHub", color: "hover:text-white" },
  { href: SOCIAL_LINKS.facebook, icon: FaFacebook, label: "Facebook", color: "hover:text-blue-500" },
  { href: SOCIAL_LINKS.instagram, icon: FaInstagram, label: "Instagram", color: "hover:text-pink-500" },
  { href: SOCIAL_LINKS.whatsapp, icon: FaWhatsapp, label: "WhatsApp", color: "hover:text-green-400" },
];

export default function ContactSection({ locale, t }: ContactSectionProps) {
  const ct = t.contact;
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  };

  return (
    <SectionWrapper id="contact">
      <Container>
        <SectionTitle title={ct.title} subtitle={ct.subtitle} />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: locale === "ar" ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="space-y-5 p-8 rounded-2xl glow-border bg-bg-card/40"
          >
            {/* Name */}
            <div>
              <label className="block text-sm text-text-secondary mb-2 font-medium">
                {ct.name_label}
              </label>
              <input
                type="text"
                placeholder={ct.name_placeholder}
                required
                className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-accent-blue/20 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-blue/60 focus:ring-1 focus:ring-accent-blue/30 transition-all duration-200 text-sm"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-text-secondary mb-2 font-medium">
                {ct.email_label}
              </label>
              <input
                type="email"
                placeholder={ct.email_placeholder}
                required
                className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-accent-blue/20 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-blue/60 focus:ring-1 focus:ring-accent-blue/30 transition-all duration-200 text-sm"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm text-text-secondary mb-2 font-medium">
                {ct.message_label}
              </label>
              <textarea
                placeholder={ct.message_placeholder}
                rows={5}
                required
                className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-accent-blue/20 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-blue/60 focus:ring-1 focus:ring-accent-blue/30 transition-all duration-200 text-sm resize-none"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full justify-center"
              disabled={loading || sent}
            >
              {sent ? (
                <>
                  <FiCheck size={16} />
                  {locale === "ar" ? "تم الإرسال!" : "Sent!"}
                </>
              ) : loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  {locale === "ar" ? "جارٍ الإرسال..." : "Sending..."}
                </span>
              ) : (
                <>
                  <FiSend size={16} />
                  {ct.send_btn}
                </>
              )}
            </Button>
          </motion.form>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, x: locale === "ar" ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-text-secondary text-sm font-mono text-accent-blue">
              // {ct.social_title}
            </p>

            <div className="space-y-3">
              {socials.map(({ href, icon: Icon, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 p-4 rounded-xl glow-border bg-bg-card/40 text-text-secondary ${color} hover:border-accent-blue/40 transition-all duration-300 group`}
                >
                  <div className="p-2 rounded-lg bg-bg-secondary">
                    <Icon size={18} className="group-hover:scale-110 transition-transform duration-200" />
                  </div>
                  <span className="font-medium text-sm">{label}</span>
                  <FiSend size={14} className="ms-auto opacity-0 group-hover:opacity-60 transition-opacity duration-200" />
                </a>
              ))}
            </div>

            {/* WhatsApp highlight */}
            <div className="p-5 rounded-xl border border-green-400/20 bg-green-400/5">
              <p className="text-green-400 text-sm font-mono mb-1">// WhatsApp</p>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-primary font-semibold hover:text-green-400 transition-colors"
              >
                +967 772 180 766
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
