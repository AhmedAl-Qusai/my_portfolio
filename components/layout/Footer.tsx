import { Locale } from "@/types";
import { SOCIAL_LINKS } from "@/constants";
import { FiGithub } from "react-icons/fi";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import Container from "@/components/ui/Container";

interface FooterProps {
  locale: Locale;
  t: {
    footer: { rights: string; made_with: string };
  };
}

export default function Footer({ locale, t }: FooterProps) {
  return (
    <footer className="border-t border-accent-blue/10 py-10">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-accent-blue font-mono">&lt;</span>
            <span className="font-display font-bold text-text-primary">AQ</span>
            <span className="text-accent-blue font-mono">/&gt;</span>
          </div>

          {/* Copyright */}
          <p className="text-text-muted text-sm text-center">
            © 2024 Ahmed Al-Qusai. {t.footer.rights}
          </p>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {[
              { href: SOCIAL_LINKS.github, icon: FiGithub, label: "GitHub" },
              { href: SOCIAL_LINKS.facebook, icon: FaFacebook, label: "Facebook" },
              { href: SOCIAL_LINKS.instagram, icon: FaInstagram, label: "Instagram" },
              { href: SOCIAL_LINKS.whatsapp, icon: FaWhatsapp, label: "WhatsApp" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-text-muted hover:text-accent-blue transition-colors duration-200"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
