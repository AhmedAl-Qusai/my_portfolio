import type { Metadata } from "next";
import { Cairo, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahmed Al-Qusai | Full Stack Developer",
  description:
    "Portfolio of Ahmed Al-Qusai — Full Stack Developer passionate about building impactful web solutions.",
  keywords: ["Ahmed Al-Qusai", "Full Stack Developer", "React", "Next.js", "Portfolio"],
  openGraph: {
    title: "Ahmed Al-Qusai | Full Stack Developer",
    description: "Portfolio of Ahmed Al-Qusai — Full Stack Developer",
    type: "website",
    locale: "ar_YE",
    alternateLocale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning>
      <body
        className={`${cairo.variable} ${syne.variable} ${jetbrains.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
