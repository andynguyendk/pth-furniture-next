import type { Metadata } from "next";
import { ParallaxComponent } from "@/components/ui/parallax-scrolling";

// Demo route for the layered parallax header — /en/parallax, /vi/parallax.
// Not linked from navigation; noindex until it moves onto a real page.

export const metadata: Metadata = {
  title: "Parallax demo",
  robots: { index: false, follow: false },
};

// Phones: free Unsplash photo by john july (sunlight on a plain wall, timber
// floor), self-hosted, with the altar cut-out placed by CSS.
// Desktop: a room photo plus a same-size layer holding the altar (and its
// shadows) on the same pixel grid, so the title can pass between them.
const ALTAR_ALT = "Carved rosewood altar table with brass worship set";

export default function ParallaxDemoPage() {
  return (
    <>
      <ParallaxComponent
        title="Cội Nguồn"
        scene={{ src: "/images/parallax/room.webp" }}
        sceneClassName="sepia-[.55] saturate-[1.3] brightness-[1.12]"
        product={{ src: "/images/parallax/altar-relit.webp", alt: ALTAR_ALT }}
        // Nano Banana render (2000x1500) + the altar cut out of it on the same
        // grid. Physics fallback: room.webp + altar-layer.webp, top-[-34%].
        phone={{
          scene: { src: "/images/parallax/room-nano.webp" },
          product: { src: "/images/parallax/altar-layer-nano.webp", alt: ALTAR_ALT },
          wall: "#837a6b",
          floor: "#60351b",
        }}
        desktop={{
          scene: { src: "/images/parallax/room-nano.webp" },
          product: { src: "/images/parallax/altar-layer-nano.webp", alt: ALTAR_ALT },
          topClassName: "top-[-37.2svh]",
        }}
      >
        <div className="mx-auto max-w-2xl space-y-8 text-center">
          <p className="font-sans text-caption uppercase tracking-[0.3em] text-gold">
            Where Heritage Lives
          </p>
          <p className="font-serif text-display-md leading-tight text-linen">
            Hand-carved altars and timber furniture, shipped from Vietnamese workshops to
            Australian homes.
          </p>
          <div className="mx-auto h-px w-12 bg-gold" />
        </div>
      </ParallaxComponent>
      <p className="bg-ink px-6 pb-12 text-center font-sans text-caption text-linen/40">
        Parallax resource by{" "}
        <a
          href="https://www.osmo.supply/"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4 hover:text-gold"
        >
          Osmo
        </a>
        {" · "}Photo by{" "}
        <a
          href="https://unsplash.com/photos/sunlight-shadows-on-wall-and-floor-i1FhBExg4ws"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4 hover:text-gold"
        >
          john july on Unsplash
        </a>
      </p>
    </>
  );
}
