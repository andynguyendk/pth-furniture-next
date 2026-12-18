import type { Config } from "tailwindcss";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const plugin = require("tailwindcss/plugin");

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      // ─── PTH Brand Color Palette ──────────────────────────────────
      colors: {
        ink: {
          DEFAULT: "#000000",
          90: "#0D0D0D",
          80: "#1A1A1A",
          70: "#262626",
        },
        linen: {
          DEFAULT: "#E9E6E3",
          90: "#F2F0EE",
          80: "#F7F5F3",
          pure: "#FAFAF9",
        },
        jade: {
          DEFAULT: "#4A7C6F",
          light: "#6B9E90",
          dark: "#2E5C51",
          mist: "#E8F0EE",
        },
        lacquer: {
          DEFAULT: "#8B1A1A",
          bright: "#C0392B",
          muted: "#A0453A",
        },
        gold: {
          DEFAULT: "#C9A96E",
          light: "#DFC18A",
          dark: "#A07840",
        },
        ash: {
          DEFAULT: "#6B6B6B",
          light: "#9A9A9A",
          50: "#F5F4F3",
        },
      },

      // ─── Typography ───────────────────────────────────────────────
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-cormorant-infant)", "Georgia", "serif"],
        vietnamese: ["var(--font-be-vietnam-pro)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      fontSize: {
        "display-2xl": ["clamp(4rem, 10vw, 10rem)", { lineHeight: "0.9" }],
        "display-xl": ["clamp(3rem, 7vw, 7rem)", { lineHeight: "0.95" }],
        "display-lg": ["clamp(2.5rem, 5vw, 5.5rem)", { lineHeight: "1" }],
        "display-md": ["clamp(2rem, 4vw, 4rem)", { lineHeight: "1.05" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75", letterSpacing: "0.01em" }],
        "body-sm": ["0.875rem", { lineHeight: "1.6", letterSpacing: "0.02em" }],
        caption: ["0.75rem", { lineHeight: "1.5", letterSpacing: "0.08em" }],
      },

      // ─── Spacing & Grid ───────────────────────────────────────────
      spacing: {
        "ma-xs": "clamp(1rem, 3vw, 2rem)",
        "ma-sm": "clamp(2rem, 5vw, 4rem)",
        "ma-md": "clamp(4rem, 8vw, 8rem)",
        "ma-lg": "clamp(6rem, 12vw, 14rem)",
        "ma-xl": "clamp(10rem, 20vw, 24rem)",
      },

      // ─── Broken Grid System (Fukinsei — asymmetry) ────────────────
      gridTemplateColumns: {
        // Golden ratio-inspired columns
        "golden": "1fr 1.618fr",
        "golden-rev": "1.618fr 1fr",
        // Lưới gỗ (latticework) grid
        "luoi-go": "repeat(12, 1fr)",
        // Asymmetric content grids
        "asymm-left": "3fr 5fr 4fr",
        "asymm-right": "4fr 5fr 3fr",
        "feature": "2fr 3fr",
        "feature-rev": "3fr 2fr",
      },
      gridTemplateRows: {
        "luoi-go": "repeat(8, 1fr)",
      },

      // ─── Animation & Transitions ──────────────────────────────────
      transitionTimingFunction: {
        // Mây và sóng (clouds and waves) easing
        "wave": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        "wave-in": "cubic-bezier(0.55, 0.06, 0.68, 0.19)",
        "wave-out": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        "water": "cubic-bezier(0.4, 0, 0.2, 1)",
        "silk": "cubic-bezier(0.77, 0, 0.175, 1)",
        "breath": "cubic-bezier(0.45, 0.05, 0.55, 0.95)",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
        "1200": "1200ms",
        "1600": "1600ms",
        "2000": "2000ms",
      },
      keyframes: {
        // Áo dài curve reveal
        "ao-dai-reveal": {
          "0%": { clipPath: "ellipse(0% 100% at 50% 100%)" },
          "100%": { clipPath: "ellipse(120% 100% at 50% 100%)" },
        },
        // Water ripple for transitions
        "wave-ripple": {
          "0%": { transform: "scaleX(0)", opacity: "0" },
          "50%": { transform: "scaleX(1.05)", opacity: "1" },
          "100%": { transform: "scaleX(1)", opacity: "1" },
        },
        // Calligraphy brush stroke
        "brush-stroke": {
          "0%": { strokeDashoffset: "1000", opacity: "0" },
          "30%": { opacity: "1" },
          "100%": { strokeDashoffset: "0", opacity: "1" },
        },
        // Slow vertical drift (Ma — negative space breathing)
        "ma-drift": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        // Subtle grain texture overlay
        "grain": {
          "0%, 100%": { backgroundPosition: "0 0" },
          "25%": { backgroundPosition: "-5% -10%" },
          "50%": { backgroundPosition: "-10% 5%" },
          "75%": { backgroundPosition: "5% -5%" },
        },
        // Tategaki — vertical text slide
        "tategaki-reveal": {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        // Shimmer for gold accents
        "shimmer": {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        // Latticework pattern fade
        "lattice-fade": {
          "0%": { opacity: "0", transform: "scale(0.98)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "ao-dai-reveal": "ao-dai-reveal 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
        "wave-ripple": "wave-ripple 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
        "brush-stroke": "brush-stroke 2s ease forwards",
        "ma-drift": "ma-drift 6s ease-in-out infinite",
        "grain": "grain 8s steps(10) infinite",
        "tategaki-reveal": "tategaki-reveal 0.6s ease forwards",
        "shimmer": "shimmer 3s linear infinite",
        "lattice-fade": "lattice-fade 0.8s ease forwards",
      },

      // ─── Backdrop & Effects ───────────────────────────────────────
      backdropBlur: {
        xs: "2px",
      },
      backgroundImage: {
        // Subtle lưới gỗ (latticework) SVG pattern
        "luoi-go-light": `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Crect width='60' height='60' fill='none'/%3E%3Cpath d='M0 30h60M30 0v60M15 0v60M45 0v60M0 15h60M0 45h60' stroke='%23E9E6E3' stroke-width='0.5' opacity='0.4'/%3E%3C/svg%3E")`,
        "luoi-go-dark": `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Crect width='60' height='60' fill='none'/%3E%3Cpath d='M0 30h60M30 0v60M15 0v60M45 0v60M0 15h60M0 45h60' stroke='%23262626' stroke-width='0.5' opacity='0.6'/%3E%3C/svg%3E")`,
        // Grain texture overlay
        "grain-overlay": `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
        // Mây và sóng (cloud and wave) gradient
        "wave-gradient": "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.03) 50%, transparent 100%)",
        // Gold shimmer
        "gold-shimmer": "linear-gradient(90deg, transparent 0%, rgba(201,169,110,0.3) 50%, transparent 100%)",
      },

      // ─── Shadows ─────────────────────────────────────────────────
      boxShadow: {
        "elevation-1": "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        "elevation-2": "0 4px 16px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)",
        "elevation-3": "0 16px 48px rgba(0,0,0,0.12), 0 4px 16px rgba(0,0,0,0.06)",
        "ink": "0 24px 80px rgba(0,0,0,0.4)",
        "jade": "0 8px 32px rgba(74,124,111,0.2)",
        "gold": "0 4px 24px rgba(201,169,110,0.25)",
        "inset-top": "inset 0 1px 0 rgba(255,255,255,0.08)",
      },

      // ─── Border Radius ────────────────────────────────────────────
      borderRadius: {
        "none": "0",
        "sm": "2px",
        "DEFAULT": "4px",
        "md": "8px",
        "lg": "16px",
        "full": "9999px",
      },

      // ─── Z-index layers ───────────────────────────────────────────
      zIndex: {
        "canvas": "0",
        "content": "10",
        "overlay": "20",
        "nav": "30",
        "modal": "40",
        "cursor": "50",
      },
    },
  },
  plugins: [
    // Custom plugin: Tategaki (vertical text) utilities
    plugin(function ({ addUtilities }: { addUtilities: (u: Record<string, Record<string, string>>) => void }) {
      addUtilities({
        ".tategaki": {
          writingMode: "vertical-rl",
          textOrientation: "mixed",
        },
        ".tategaki-upright": {
          writingMode: "vertical-rl",
          textOrientation: "upright",
        },
        ".tategaki-lr": {
          writingMode: "vertical-lr",
          textOrientation: "mixed",
        },
        ".text-stroke-1": {
          "-webkit-text-stroke": "1px currentColor",
          color: "transparent",
        },
        ".text-stroke-thin": {
          "-webkit-text-stroke": "0.5px currentColor",
          color: "transparent",
        },
        ".font-feature-traditional": {
          fontFeatureSettings: "'trad' on, 'kern' on, 'liga' on",
        },
        ".font-feature-tabular": {
          fontFeatureSettings: "'tnum' on, 'kern' on",
        },
        ".will-change-transform": {
          willChange: "transform",
        },
        ".will-change-opacity": {
          willChange: "opacity",
        },
        ".gpu-layer": {
          transform: "translateZ(0)",
          backfaceVisibility: "hidden",
        },
        ".mask-fade-bottom": {
          maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
        },
        ".mask-fade-top": {
          maskImage: "linear-gradient(to top, black 60%, transparent 100%)",
        },
        ".mix-exclusion": {
          mixBlendMode: "exclusion",
        },
        ".mix-overlay": {
          mixBlendMode: "overlay",
        },
        ".mix-multiply": {
          mixBlendMode: "multiply",
        },
      });
    }),
  ],
};

export default config;
