import type { Metadata } from "next";
import { Locale } from "@/types";
import { getDir } from "@/lib/utils";
import { getTranslations } from "@/lib/translations";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = params.locale as Locale;
  const t = getTranslations(locale);

  return {
    title: `Ahmed Al-Qusai | ${t.hero.role}`,
    description: t.hero.description,
    openGraph: {
      title: `Ahmed Al-Qusai | ${t.hero.role}`,
      description: t.hero.description,
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ar: "/ar",
        en: "/en",
      },
    },
  };
}

export function generateStaticParams() {
  return [{ locale: "ar" }, { locale: "en" }];
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  if (!["ar", "en"].includes(locale)) notFound();

  return (
    <html lang={locale} dir={getDir(locale)}>
      <body>{children}</body>
    </html>
  );
}
