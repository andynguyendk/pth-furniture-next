import { useTranslations } from "next-intl";
import Link from "next/link";
import { SectionNumber } from "@/components/ui/VerticalText";

export function Footer({ locale }: { locale: string }) {
  const t = useTranslations("footer");

  const columns = [
    {
      heading: t("collections"),
      links: [
        { label: t("collections"), href: "/collections" },
        { label: t("craft"), href: "/craftsmanship" },
        { label: t("sustainability"), href: "/sustainability" },
        { label: t("press"), href: "/press" },
      ],
    },
    {
      heading: t("about"),
      links: [
        { label: t("about"), href: "/story" },
        { label: t("care"), href: "/care" },
        { label: t("shipping"), href: "/shipping" },
        { label: t("returns"), href: "/returns" },
      ],
    },
    {
      heading: t("contact"),
      links: [
        { label: t("contact"), href: "/contact" },
        { label: t("privacy"), href: "/privacy" },
        { label: t("terms"), href: "/terms" },
      ],
    },
  ];

  return (
    <footer className="bg-ink text-linen relative overflow-hidden">
      {/* Latticework — lưới gỗ texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-luoi-go-dark opacity-30 pointer-events-none"
      />

      <div className="relative z-content">
        {/* ── Main footer body ─────────────────────────────────── */}
        <div className="px-6 md:px-16 lg:px-24 pt-24 pb-16">
          <div className="grid lg:grid-cols-asymm-left gap-16 lg:gap-24">

            {/* Brand column */}
            <div className="flex flex-col justify-between gap-12">
              {/* Logo + tagline */}
              <div>
                <div className="flex items-end gap-3 mb-6">
                  <span className="font-serif text-3xl tracking-[0.12em] text-linen leading-none">PTH</span>
                  <span className="font-sans text-[0.55rem] tracking-[0.3em] text-linen/40 uppercase pb-1">Furniture</span>
                  <span aria-hidden="true" className="font-serif text-gold/30 text-sm tategaki-upright pb-1">
                    {t("charsDecoration")}
                  </span>
                </div>
                <p className="font-serif text-display-md text-linen/80 leading-tight max-w-xs whitespace-pre-line">
                  {t("tagline")}
                </p>
              </div>

              {/* Contact details */}
              <div className="space-y-2">
                <p className="font-sans text-caption text-linen/40 tracking-[0.08em]">{t("address")}</p>
                <a
                  href={`mailto:${t("email")}`}
                  className="font-sans text-caption text-linen/50 hover:text-gold transition-colors duration-300 tracking-[0.08em]"
                >
                  {t("email")}
                </a>
              </div>

              {/* Social */}
              <div className="flex gap-6">
                {(["instagram", "pinterest", "youtube"] as const).map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-linen/40 hover:text-linen transition-colors duration-300"
                    aria-label={t(`social.${s}`)}
                  >
                    {t(`social.${s}`)}
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            <div className="grid grid-cols-3 gap-8">
              {columns.map((col) => (
                <div key={col.heading} className="space-y-6">
                  <p className="font-sans text-caption tracking-[0.25em] uppercase text-linen/30">
                    {col.heading}
                  </p>
                  <ul className="space-y-3">
                    {col.links.map(({ label, href }) => (
                      <li key={href}>
                        <Link
                          href={`/${locale}${href}`}
                          className="font-sans text-body-sm text-linen/60 hover:text-linen transition-colors duration-300"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* ── Bottom bar ───────────────────────────────────────── */}
        <div className="px-6 md:px-16 lg:px-24 py-6 border-t border-linen/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-caption text-linen/30">{t("copyright")}</p>
          <p className="font-sans text-caption text-linen/20 italic">{t("madeWith")}</p>
        </div>
      </div>
    </footer>
  );
}
