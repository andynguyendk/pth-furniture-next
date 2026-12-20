import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { categories, previewImages } from "@/components/home/catalogue";
import { HomeShop, HomeHeader, ProductRail } from "@/components/home/HomeShop";
import styles from "@/components/home/home.module.css";

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: "home" });
  const otherLocale = locale === "vi" ? "en" : "vi";

  return (
    <div className={styles.home}>
      <HomeShop>
        <HomeHeader />

        <main id="main-content">
          <section className={styles.hero} aria-labelledby="heritage-title">
            <div className={styles.heroArt}>
              <Image
                className={styles.heroRoom}
                src="/images/home/furnished-room.webp"
                alt=""
                fill
                priority
                sizes="(max-width: 700px) 150vw, (max-width: 1536px) 100vw, 1536px"
              />
              <div className={styles.heroAltar}>
                <Image
                  src="/images/parallax/altar-cut-nano.webp"
                  alt={t("heroAlt")}
                  fill
                  priority
                  sizes="(max-width: 700px) 60vw, (max-width: 1536px) 36vw, 545px"
                />
              </div>
            </div>
            <div className={styles.heroCopy}>
              <h1 id="heritage-title">
                <span>{t("heroTitle")}</span>
                <span lang={otherLocale}>{t("heroTitleSecondary")}</span>
              </h1>
              <p>{t("heroDescription")}</p>
              <div className={styles.heroActions}>
                <a href="#collections" className={styles.lightButton}>{t("explore")}</a>
                <a href="#workshop" className={styles.outlineButton}>{t("craftsmanship")}</a>
              </div>
            </div>
          </section>

          <ul className={styles.promises} aria-label={t("promises.label")}>
            {(["craft", "timber", "bespoke", "delivery"] as const).map((key) => (
              <li key={key}>{t(`promises.${key}`)}</li>
            ))}
          </ul>

          <div className={styles.catalogue}>
            <section id="collections" aria-labelledby="collection-title">
              <h2 id="collection-title">{t("collections")}</h2>
              <div className={styles.categories}>
                {categories.map((category) => (
                  <a key={category.id} id={category.id} href={`#${category.product}`} className={styles.category}>
                    <div className={styles.categoryPhoto}>
                      <Image
                        src={`${previewImages}/${category.image}.webp`}
                        alt=""
                        fill
                        sizes="(max-width: 700px) 46vw, (max-width: 1500px) 23vw, 340px"
                      />
                    </div>
                    <span className={styles.categoryName}>{t(`categories.${category.id}.name`)}</span>
                    <span className={styles.categorySubtitle} lang={otherLocale}>
                      — {t(`categories.${category.id}.secondary`)}
                    </span>
                  </a>
                ))}
              </div>
            </section>

            <ProductRail />
          </div>

          <section className={styles.story} id="story" aria-labelledby="story-title">
            <p className={styles.eyebrow}>{t("story.eyebrow")}</p>
            <h2 id="story-title" lang="vi">Uống nước nhớ nguồn.</h2>
            <p lang="en">When you drink water, remember its source.</p>
            <p>{t("story.description")}</p>
          </section>

          <section className={styles.workshop} id="workshop" aria-labelledby="workshop-title">
            <div className={styles.workshopPhoto}>
              <Image
                src={`${previewImages}/p1.webp`}
                alt={t("workshop.imageAlt")}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1500px) 62vw, 900px"
              />
            </div>
            <div className={styles.workshopCopy}>
              <p className={styles.eyebrow}>{t("workshop.eyebrow")}</p>
              <h2 id="workshop-title">{t("workshop.title")}</h2>
              <p>{t("workshop.description")}</p>
              <a href="#story" className={styles.outlineButton}>{t("workshop.cta")}</a>
            </div>
          </section>
        </main>
      </HomeShop>
    </div>
  );
}
