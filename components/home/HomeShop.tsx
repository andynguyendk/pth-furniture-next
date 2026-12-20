"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { formatPrice, previewImages, products, type Product } from "./catalogue";
import styles from "./home.module.css";

type Panel = "menu" | "search" | "account" | "cart" | Product;
type ProductId = Product["id"];

const ShopContext = createContext<{
  count: number;
  open: (panel: Panel) => void;
  add: (id: ProductId) => void;
} | null>(null);

function useShop() {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("Home shop controls require HomeShop");
  return shop;
}

const navigation = [
  { label: "collections", href: "#collections" },
  { label: "altars", href: "#altar-tables" },
  { label: "shrines", href: "#shrines" },
  { label: "statues", href: "#wooden-statues" },
  { label: "story", href: "#story" },
  { label: "workshop", href: "#workshop" },
] as const;

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations("home.nav");
  const email = useTranslations("footer")("email");

  return (
    <nav aria-label={t("label")} className={styles.nav}>
      {navigation.map(({ label, href }) => (
        <a key={label} href={href} onClick={onNavigate}>{t(label)}</a>
      ))}
      <a href={`mailto:${email}`} onClick={onNavigate}>{t("contact")}</a>
    </nav>
  );
}

const icons = {
  menu: <path d="M3 5h14M3 10h14M3 15h14" />,
  search: <><circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 4 4" /></>,
  account: <><circle cx="10" cy="6" r="3" /><path d="M4 17v-1a6 6 0 0 1 12 0v1" /></>,
  cart: <><path d="M1.5 3.5h2.3l2.1 9.1h9.2l2-6.4H4.6" /><circle cx="7.4" cy="16" r="1" /><circle cx="14.4" cy="16" r="1" /></>,
  close: <path d="m5 5 10 10M15 5 5 15" />,
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none"
      stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

export function HomeHeader() {
  const t = useTranslations("home");
  const locale = useLocale();
  const { count, open } = useShop();
  const nextLocale = locale === "vi" ? "en" : "vi";

  return (
    <header className={styles.header}>
      <button type="button" className={`${styles.iconButton} ${styles.menuButton}`} aria-label={t("menu")}
        aria-haspopup="dialog" onClick={() => open("menu")}>
        <Icon name="menu" />
      </button>
      <Link href={`/${locale}`} className={styles.brand}>
        <span className={styles.seal} aria-hidden="true">源</span>
        <span lang="vi" className={styles.brandName}>Cội Nguồn<span lang="en">PTH Furniture</span></span>
      </Link>
      <Navigation />
      <div className={styles.headerActions}>
        {(["search", "account", "cart"] as const).map((name) => (
          <button
            type="button" key={name} className={styles.iconButton}
            aria-label={name === "cart" && count ? `${t(name)} (${count})` : t(name)}
            aria-haspopup="dialog" onClick={() => open(name)}
          >
            <Icon name={name} />
            {name === "cart" && count > 0 && <span className={styles.cartCount}>{count}</span>}
          </button>
        ))}
        <span className={styles.currency}>AUD<span> ($)</span></span>
        <Link href={`/${nextLocale}`} lang={nextLocale} aria-label={t("switchLanguage")}
          className={styles.language}>
          {nextLocale.toUpperCase()}
        </Link>
      </div>
    </header>
  );
}

function ProductPrice({ price }: { price: number }) {
  const t = useTranslations("home");
  const locale = useLocale();

  return (
    <p className={styles.price}>
      <span>{formatPrice(price, locale)}</span>
      <span className={styles.samplePrice}>{t("samplePrice")}</span>
    </p>
  );
}

export function ProductRail() {
  const t = useTranslations("home");
  const locale = useLocale();
  const { open, add } = useShop();
  const [expanded, setExpanded] = useState(false);
  const railRef = useRef<HTMLUListElement>(null);

  return (
    <section className={styles.arrivals} id="new-arrivals" aria-labelledby="arrivals-title">
      <div className={styles.sectionHeading}>
        <h2 id="arrivals-title">{t("arrivals")}</h2>
        <button type="button" className={styles.viewAll} aria-expanded={expanded} aria-controls="products"
          onClick={() => {
            if (railRef.current) railRef.current.scrollLeft = 0;
            setExpanded(!expanded);
          }}>
          {t(expanded ? "collapse" : "viewAll")}
        </button>
      </div>
      <ul id="products" ref={railRef} className={expanded ? styles.expanded : styles.rail}>
        {products.map((product) => (
          <li key={product.id} id={product.id} className={styles.product}>
            <div className={styles.productPhoto}>
              <Image
                src={`${previewImages}/${product.image}.webp`}
                alt={t(`products.${product.id}.name`)}
                fill
                sizes="(max-width: 700px) 52vw, (max-width: 1500px) 20vw, 280px"
              />
              {"badge" in product && <span className={styles.badge}>{t(product.badge)}</span>}
              <div className={styles.productActions}>
                <button type="button" className={styles.lightButton} onClick={() => open(product)}>
                  {t("quickView")}
                </button>
                <button type="button" className={styles.redButton} onClick={() => add(product.id)}>
                  {t("addToCart")}
                </button>
              </div>
            </div>
            <h3>{t(`products.${product.id}.name`)}</h3>
            <p className={styles.productSubtitle} lang={locale === "vi" ? "en" : "vi"}>
              {t(`products.${product.id}.secondary`)}
            </p>
            <ProductPrice price={product.price} />
          </li>
        ))}
      </ul>
    </section>
  );
}

const cartStorageKey = "pth-preview-cart";

function searchText(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replaceAll("đ", "d");
}

export function HomeShop({ children }: { children: ReactNode }) {
  const t = useTranslations("home");
  const email = useTranslations("footer")("email");
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<ProductId[] | null>(null);
  const kind = typeof panel === "object" && panel !== null ? "product" : panel;

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(sessionStorage.getItem(cartStorageKey) ?? "[]");
      setCart(Array.isArray(saved) ? saved.filter((id) => products.some((p) => p.id === id)) : []);
    } catch {
      setCart([]);
    }
  }, []);

  useEffect(() => {
    if (cart === null) return;
    try {
      sessionStorage.setItem(cartStorageKey, JSON.stringify(cart));
    } catch {
      // The preview cart still works in memory if the browser blocks storage.
    }
  }, [cart]);

  useEffect(() => {
    const modal = dialog.current;
    if (!kind || !modal) return;
    if (!modal.open) modal.showModal();
    (kind === "search" ? search.current : title.current)?.focus();
  }, [kind]);

  function close() {
    dialog.current?.close();
    setPanel(null);
  }

  function add(id: ProductId) {
    setCart((previous) => [...(previous ?? []), id]);
    setPanel("cart");
  }

  const matchingProducts = kind === "search" ? products.filter((product) => {
    const name = t(`products.${product.id}.name`);
    const secondary = t(`products.${product.id}.secondary`);
    return searchText(`${name} ${secondary}`).includes(searchText(query.trim()));
  }) : [];

  return (
    <ShopContext.Provider value={{ count: cart?.length ?? 0, open: setPanel, add }}>
      {children}
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="shop-panel-title"
        onClose={() => setPanel(null)}>
        {panel && (
          <>
            <div className={styles.dialogHeading}>
              <h2 id="shop-panel-title" ref={title} tabIndex={-1}>
                {typeof panel === "string" ? t(panel) : t(`products.${panel.id}.name`)}
              </h2>
              <button type="button" aria-label={t("close")} className={styles.iconButton} onClick={close}>
                <Icon name="close" />
              </button>
            </div>
            {panel === "menu" && <Navigation onNavigate={close} />}
            {panel === "search" && (
              <>
                <input type="search" ref={search} aria-label={t("search")} placeholder={t("searchPlaceholder")}
                  value={query} onChange={(event) => setQuery(event.target.value)} />
                {matchingProducts.length > 0 ? (
                  <ul className={styles.dialogList}>
                    {matchingProducts.map((product) => (
                      <li key={product.id}>
                        <button type="button" onClick={() => setPanel(product)}>{t(`products.${product.id}.name`)}</button>
                      </li>
                    ))}
                  </ul>
                ) : <p>{t("noResults")}</p>}
              </>
            )}
            {panel === "account" && (
              <>
                <p>{t("accountMessage")}</p>
                <a href={`mailto:${email}`} className={styles.redButton}>{t("nav.contact")}</a>
              </>
            )}
            {panel === "cart" && (
              <>
                <p>{t(cart?.length ? "cartMessage" : "emptyCart")}</p>
                {cart && cart.length > 0 && (
                  <ul className={styles.dialogList}>
                    {products.map((product) => {
                      const quantity = cart.filter((id) => id === product.id).length;
                      if (!quantity) return null;

                      return (
                        <li key={product.id} className={styles.cartLine}>
                          <div>
                            <p>{quantity} × {t(`products.${product.id}.name`)}</p>
                            <ProductPrice price={quantity * product.price} />
                          </div>
                          <button type="button" onClick={() => setCart((items) =>
                            items?.filter((id, index) => index !== items.indexOf(product.id)) ?? []
                          )}>{t("remove")}</button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </>
            )}
            {typeof panel === "object" && (
              <>
                <div className={`${styles.productPhoto} ${styles.dialogPhoto}`}>
                  <Image src={`${previewImages}/${panel.image}.webp`} alt="" fill sizes="400px" />
                </div>
                <ProductPrice price={panel.price} />
                <button type="button" className={styles.redButton} onClick={() => add(panel.id)}>{t("addToCart")}</button>
              </>
            )}
          </>
        )}
      </dialog>
    </ShopContext.Provider>
  );
}
