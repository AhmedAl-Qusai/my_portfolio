export type Locale = "ar" | "en";

export interface Project {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  tech: string[];
  github?: string;
  live?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "languages" | "databases" | "deployment" | "tools";
  icon?: string;
}

export interface NavItem {
  labelAr: string;
  labelEn: string;
  href: string;
}
