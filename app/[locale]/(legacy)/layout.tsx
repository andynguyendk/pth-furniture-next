import { useLocale } from "next-intl";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";

export default function LegacyLayout({ children }: { children: React.ReactNode }) {
  const locale = useLocale();

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <Header locale={locale} />
      <main id="main-content">{children}</main>
      <Footer locale={locale} />
    </SmoothScrollProvider>
  );
}
