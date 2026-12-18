import { HeroSection } from "@/components/sections/HeroSection";
import { CraftSection } from "@/components/sections/CraftSection";
import { ConfiguratorSection } from "@/components/sections/ConfiguratorSection";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: `${t("siteName")} — ${t("tagline")}`,
    description: t("description"),
  };
}

// ─── Home page ────────────────────────────────────────────────────────────────
// Section order:
//   1. Hero           — áo dài headline, 3D canvas, slow-mo craft video BG
//   2. Craft          — full-bleed artisan video, stats, Ma breathing space
//   3. Collections    — broken-grid product grid with hover reveals
//   4. Configurator   — real-time 3D + AR
//   5. Story          — brand narrative
//   6. AR teaser      — mobile AR entry point
//
// All sections are lazily animated by GSAP ScrollTrigger.
// The page has no banners or pop-ups (Kanso — purposeful simplicity).

export default function HomePage() {
  return (
    <>
      {/* ── 一 Hero ─────────────────────────────────────────────── */}
      <HeroSection />

      {/* ── 二 Craft ────────────────────────────────────────────── */}
      <CraftSection />

      {/* ── 三 Collections (placeholder — full grid in /collections) */}
      <section
        id="collections"
        className="min-h-screen bg-linen-pure py-32 px-6 md:px-16 lg:px-24 relative"
        aria-label="Collections preview"
      >
        {/* Latticework accent */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-luoi-go-light opacity-20 pointer-events-none"
        />
        <div className="relative z-content max-w-6xl mx-auto">
          <div className="flex items-baseline gap-8 mb-16">
            <span className="tategaki-upright font-serif text-gold/30 text-xs">三</span>
            <div>
              <p className="font-sans text-caption tracking-[0.3em] text-jade uppercase mb-3">
                Collections
              </p>
              <h2 className="font-serif text-display-xl text-ink leading-tight">
                Curated for the<br />
                <span className="text-stroke-thin">Refined Home</span>
              </h2>
            </div>
          </div>

          {/* Broken grid — Fukinsei asymmetry */}
          <div className="grid grid-cols-1 md:grid-cols-luoi-go gap-4 auto-rows-[280px]">
            {/* Feature card — spans 7 columns */}
            <div className="product-card md:col-span-7 md:row-span-2 relative bg-ash-50 overflow-hidden group cursor-none">
              <div className="absolute inset-0 bg-gradient-to-br from-ash-50 to-linen" />
              <div className="absolute bottom-8 left-8 z-10">
                <p className="font-sans text-caption tracking-[0.2em] text-ash uppercase mb-2">Signature Collection</p>
                <h3 className="font-serif text-display-md text-ink">Sông Hương Sofa</h3>
              </div>
              {/* Hover reveal overlay */}
              <div className="product-card-overlay absolute inset-0 bg-ink/90 z-20 flex items-center justify-center">
                <div className="text-center text-linen space-y-4">
                  <p className="font-sans text-caption tracking-[0.2em] uppercase text-linen/60">Natural Teak · Linen</p>
                  <p className="font-serif text-display-md">From AUD 4,200</p>
                  <p className="font-sans text-body-sm text-linen/70 max-w-xs">
                    Inspired by the curves of the Perfume River at dusk
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary cards */}
            <div className="product-card md:col-span-5 relative bg-linen overflow-hidden group cursor-none">
              <div className="absolute inset-0 bg-gradient-to-br from-linen to-linen-90" />
              <div className="absolute bottom-6 left-6 z-10">
                <h3 className="font-serif text-display-md text-ink">Hội An Chair</h3>
              </div>
              <div className="product-card-overlay absolute inset-0 bg-ink/90 z-20 flex items-center justify-center">
                <p className="font-serif text-display-md text-linen">From AUD 1,800</p>
              </div>
            </div>

            <div className="product-card md:col-span-3 md:-mt-8 relative bg-jade-mist overflow-hidden group cursor-none">
              <div className="absolute bottom-6 left-6 z-10">
                <h3 className="font-serif text-display-md text-ink">Đồng Nai Table</h3>
              </div>
              <div className="product-card-overlay absolute inset-0 bg-ink/90 z-20 flex items-center justify-center">
                <p className="font-serif text-display-md text-linen">From AUD 3,100</p>
              </div>
            </div>

            <div className="product-card md:col-span-2 relative bg-linen-90 overflow-hidden group cursor-none">
              <div className="absolute bottom-6 left-6 z-10">
                <h3 className="font-serif text-lg text-ink">Lacquer Cabinet</h3>
              </div>
              <div className="product-card-overlay absolute inset-0 bg-ink/90 z-20 flex items-center justify-center">
                <p className="font-serif text-xl text-linen">From AUD 2,400</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 四 Configurator ─────────────────────────────────────── */}
      <ConfiguratorSection />

      {/* ── 五 Story teaser ─────────────────────────────────────── */}
      <section
        id="story"
        className="bg-linen py-32 px-6 md:px-16 lg:px-24"
        aria-label="Brand story"
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-golden gap-16 items-center">
            <div className="space-y-8">
              <span className="tategaki-upright font-serif text-gold/30 text-xs">五</span>
              <p className="font-sans text-caption tracking-[0.3em] text-jade uppercase">Our Story</p>
              <h2 className="font-serif text-display-xl text-ink leading-tight">
                Rooted in Vietnam,<br />
                <em className="not-italic text-stroke-thin">Refined for the World</em>
              </h2>
              <div className="h-px w-12 bg-gold" />
              <p className="font-sans text-body-lg text-ash leading-relaxed max-w-md">
                In the workshops of Hội An, master artisans have shaped wood for generations.
                The same hand positions, the same slow-curing lacquer, the same reverence for
                grain direction — these are not techniques. They are inheritance.
              </p>
              <a
                href={`/en/story`}
                className="inline-flex items-center gap-3 font-sans text-body-sm tracking-[0.15em] uppercase text-ink border-b border-ink/20 pb-1 hover:border-gold hover:text-jade transition-all duration-300"
              >
                Read the Full Story
                <span aria-hidden="true" className="text-gold">→</span>
              </a>
            </div>
            {/* Ma (negative space) — intentional emptiness on right */}
            <div className="hidden lg:block aspect-[3/4] bg-ash-50 relative">
              <div className="absolute inset-0 luoi-go-accent" />
              <div className="absolute bottom-8 right-8 tategaki font-sans text-[0.6rem] tracking-[0.3em] text-ash/40 uppercase">
                物語 · Our Story
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
