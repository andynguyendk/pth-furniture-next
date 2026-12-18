import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";

// Supported locales — extend here for future languages (zh, ja, ko, etc.)
export const locales = ["en", "vi"] as const;
export type Locale = (typeof locales)[number];

export default getRequestConfig(async ({ requestLocale }) => {
  // Use the new requestLocale API (next-intl 3.22+)
  const locale = await requestLocale;

  // Validate incoming locale against supported list
  if (!locale || !locales.includes(locale as Locale)) notFound();

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
    // Vietnamese date/number formatting
    timeZone: "Australia/Sydney",
    now: new Date(),
    formats: {
      dateTime: {
        short: { day: "numeric", month: "short", year: "numeric" },
      },
      number: {
        currency: {
          style: "currency",
          currency: locale === "vi" ? "VND" : "AUD",
        },
        percent: { style: "percent", maximumFractionDigits: 0 },
      },
    },
  };
});
