import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales } from "@/lib/i18n/request";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import "../globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF9" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    title: {
      default: `${t("siteName")} — ${t("tagline")}`,
      template: `%s | ${t("siteName")}`,
    },
    description: t("description"),
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pthfurniture.com.au"),
    alternates: {
      canonical: "/",
      languages: {
        "en-AU": "/en",
        "vi-VN": "/vi",
      },
    },
    openGraph: {
      type: "website",
      locale: t("locale"),
      siteName: t("siteName"),
      title: `${t("siteName")} — ${t("tagline")}`,
      description: t("description"),
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: t("siteName") }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${t("siteName")} — ${t("tagline")}`,
      description: t("description"),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as (typeof locales)[number])) notFound();

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        {/* Skip-to-content for accessibility (Omotenashi — digital hospitality) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-linen focus:text-ink focus:px-4 focus:py-2 focus:font-sans focus:text-sm"
        >
          {locale === "vi" ? "Chuyển đến nội dung chính" : "Skip to main content"}
        </a>

        <NextIntlClientProvider messages={messages}>
          <SmoothScrollProvider>
            {/* Custom cursor — desktop only (hidden on touch via CSS) */}
            <CustomCursor />

            <Header locale={locale} />

            <main id="main-content">
              {children}
            </main>

            <Footer locale={locale} />
          </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
