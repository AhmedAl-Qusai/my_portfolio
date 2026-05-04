# Ahmed Al-Qusai | Portfolio Website

A modern, high-performance personal portfolio built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

## ✨ Features

- ⚡ Optimized Core Web Vitals (LCP, FCP, CLS)
- 🌍 Full bilingual support (Arabic / English) with i18n routing
- 🎨 Tech Dark theme with blue accent glow system
- 📱 Mobile-first, fully responsive
- 🎬 Framer Motion animations (lightweight)
- 🔤 Google Fonts: Cairo (Arabic) + Syne (Display) + JetBrains Mono
- 📦 Total page size < 3MB

## 🗂️ Project Structure

```
/app
  /[locale]         → Arabic & English routes (/ar, /en)
  layout.tsx        → Root layout with font definitions
  globals.css       → Global styles & design tokens
/components
  /layout           → Navbar, Footer
  /sections         → Hero, About, Skills, Projects, Experience, Contact
  /ui               → Container, Button, SectionWrapper, SectionTitle, ProjectCard
/constants          → Site data (projects, skills, social links, nav)
/lib                → Utilities, translation loader
/types              → TypeScript interfaces
/public
  /locales          → ar.json, en.json translation files
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/AhmedAl-Qusai/portfolio.git
cd portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it will redirect to `/ar` by default.

Switch to English: [http://localhost:3000/en](http://localhost:3000/en)

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## ☁️ Deploy on Vercel

### Option 1: Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option 2: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"New Project"**
4. Import your GitHub repository
5. Vercel auto-detects Next.js — click **Deploy**
6. Your site is live! 🎉

### Environment Variables

No environment variables required for basic deployment.

## 🔧 Customization

### Update personal info
Edit `/constants/index.ts` to update projects, skills, and social links.

### Update translations
Edit `/public/locales/ar.json` and `/public/locales/en.json`.

### Change theme colors
Edit `/tailwind.config.ts` under `theme.extend.colors`.

## 📄 License

MIT © Ahmed Al-Qusai
