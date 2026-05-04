import { NavItem, Project, Skill } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { labelAr: "الرئيسية", labelEn: "Home", href: "#home" },
  { labelAr: "عني", labelEn: "About", href: "#about" },
  { labelAr: "المهارات", labelEn: "Skills", href: "#skills" },
  { labelAr: "المشاريع", labelEn: "Projects", href: "#projects" },
  { labelAr: "المدوّنة", labelEn: "Blog", href: "#blog" },
  { labelAr: "التواصل", labelEn: "Contact", href: "#contact" },
];

export const PROJECTS: Project[] = [
  {
    id: "lms",
    titleAr: "نظام إدارة التعلم",
    titleEn: "Learning Management System",
    descriptionAr:
      "نظام متكامل لإدارة مهام الطالب وتنظيم العملية الدراسية بشكل احترافي. تم تطويره من الصفر خلال 3 أسابيع فقط.",
    descriptionEn:
      "A complete system for managing student tasks and organizing the study process professionally. Fully developed from scratch in only 3 weeks.",
    tech: ["C#", "SQL Server", ".NET"],
    featured: true,
  },
  {
    id: "ecommerce",
    titleAr: "متجر إلكتروني متكامل",
    titleEn: "Full E-Commerce Store",
    descriptionAr:
      "متجر إلكتروني متكامل مع لوحة تحكم لإدارة المنتجات والطلبات، وتكامل مع بوابات الدفع الإلكتروني.",
    descriptionEn:
      "A complete e-commerce store with an admin dashboard for managing products and orders, integrated with online payment gateways.",
    tech: ["Next.js", "React", "MongoDB", "Tailwind CSS"],
    featured: true,
  },
  {
    id: "portfolio",
    titleAr: "موقع بورتفوليو",
    titleEn: "Portfolio Website",
    descriptionAr:
      "موقع بورتفوليو تعريفي لفريق عمل يعرض الخدمات والأعمال بتصميم حديث ومرتب.",
    descriptionEn:
      "An introductory portfolio website for a team showcasing services and works with a modern, clean design.",
    tech: ["HTML", "CSS", "JavaScript"],
    featured: false,
  },
  {
    id: "buntan",
    titleAr: "موقع شركة بنيان",
    titleEn: "Buntan Company Website",
    descriptionAr:
      "موقع رسمي لشركة بنيان لعرض خدماتها وأعمالها بتصميم احترافي موجه للشركات.",
    descriptionEn:
      "Official website for Buntan Company showcasing its services and works with a professional corporate design.",
    tech: ["HTML", "CSS", "JavaScript"],
    featured: false,
  },
];

export const SKILLS: Skill[] = [
  // Frontend
  { name: "React.js", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "HTML5", category: "frontend" },
  { name: "CSS3", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Responsive Design", category: "frontend" },
  { name: "SEO Optimization", category: "frontend" },
  // Backend
  { name: "Node.js", category: "backend" },
  { name: "PHP", category: "backend" },
  { name: "Laravel", category: "backend" },
  { name: "REST APIs", category: "backend" },
  // Languages
  { name: "TypeScript", category: "languages" },
  { name: "C#", category: "languages" },
  { name: "C++", category: "languages" },
  // Databases
  { name: "MongoDB", category: "databases" },
  { name: "MySQL", category: "databases" },
  { name: "SQL Server", category: "databases" },
  { name: "Mongoose", category: "databases" },
  // Deployment
  { name: "Vercel", category: "deployment" },
  { name: "Netlify", category: "deployment" },
  { name: "VPS / Hostinger", category: "deployment" },
  { name: "Nginx", category: "deployment" },
  { name: "PM2", category: "deployment" },
  // Tools
  { name: "Git & GitHub", category: "tools" },
  { name: "WordPress", category: "tools" },
  { name: "next-intl", category: "tools" },
  { name: "Axios / Fetch", category: "tools" },
  { name: "CMS Integration", category: "tools" },
  { name: "A11Y / ARIA", category: "tools" },
  { name: "Microsoft Office", category: "tools" },
];

export const SOCIAL_LINKS = {
  github: "https://github.com/AhmedAl-Qusai",
  facebook: "https://www.facebook.com/share/1AisrBkRLt/",
  instagram: "https://www.instagram.com/eq_42",
  whatsapp: "https://wa.me/967772180766",
};
