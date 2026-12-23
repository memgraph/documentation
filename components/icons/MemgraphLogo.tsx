import NextLink from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import ProductIcon, { type ProductKey } from "../home/ProductIcon";

// Product tabs preview: the upper-left corner is a product switcher, as designed in
// Figma ("Web 2026", 07 · Docs homepage). One button shows where you are (logo, name,
// divider, chevron) and opens a menu with every product; each menu item opens that
// product's overview. The docs home (/docs) belongs to no product, so there the
// button reads "Docs" and the menu marks "All products" as current. Styles:
// .product-switcher* in styles/globals.css.

export type Product = {
  key: ProductKey;
  prefix: string;
  name: string;
  description: string;
  badge?: string;
};

export const PRODUCTS: Product[] = [
  {
    key: "db",
    prefix: "/database",
    name: "Memgraph DB",
    description: "The graph database for real-time AI",
  },
  {
    key: "zero",
    prefix: "/memgraph-zero",
    name: "Memgraph Zero",
    description: "Query data where it lives",
  },
  {
    key: "lore",
    prefix: "/memgraph-lore",
    name: "Memgraph Lore",
    description: "The graph intelligence workspace",
    badge: "New",
  },
];

// The product a page belongs to: the one whose folder it is in. The docs home (/) belongs
// to none. The search box (components/algolia-search) uses it too.
export const productOf = (pathname: string): Product | null =>
  pathname === "/" ? null : PRODUCTS.find((p) => pathname.startsWith(p.prefix)) ?? PRODUCTS[0];

// The docs home: the gradient Memgraph M in both themes (the brand keeps the gradient
// M on dark backgrounds). Inside a product the button shows that product's icon tile.
const MemgraphMark = () => <img className="product-switcher-mark" src="/docs/memgraph-logo-navigation.svg" alt="" />;

const Chevron = ({ open }: { open: boolean }) => {
  const dir = open ? "up" : "down";
  return (
    <span className="product-switcher-chevron" aria-hidden="true">
      <img className="light-only" src={`/docs/docs-home/chevron-${dir}-light.svg`} alt="" />
      <img className="dark-only" src={`/docs/docs-home/chevron-${dir}-dark.svg`} alt="" />
    </span>
  );
};

export const NewBadge = ({ children }: { children: string }) => <span className="product-new-badge">{children}</span>;

export const MemgraphLogo = () => {
  const { pathname } = useRouter();
  const current = productOf(pathname);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click, on Escape and after navigating.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  useEffect(() => setOpen(false), [pathname]);

  // Tells globals.css which product this page is in, so the phone menu lists
  // only that product's pages, like the desktop sidebar.
  useEffect(() => {
    const root = document.documentElement;
    if (current) root.dataset.product = current.key;
    else delete root.dataset.product;
  }, [current]);

  return (
    <div ref={ref} className="product-switcher">
      <button
        type="button"
        className="nextra-focus product-switcher-button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${current ? current.name : "Memgraph docs"}: switch product`}
        onClick={() => setOpen((o) => !o)}
      >
        {current ? <ProductIcon product={current.key} size={28} /> : <MemgraphMark />}
        <span className="product-switcher-name">{current ? current.name : "Docs"}</span>
        <span className="product-switcher-rule" aria-hidden="true" />
        <Chevron open={open} />
      </button>

      {open && (
        <div role="menu" className="product-switcher-menu">
          <NextLink href="/" role="menuitem" className={`product-switcher-item${current ? "" : " is-current"}`}>
            <span className="product-switcher-text">
              <span className="product-switcher-title">All products</span>
              <span className="product-switcher-description">Overview of the Memgraph docs</span>
            </span>
          </NextLink>
          <div className="product-switcher-divider" />
          <p className="product-switcher-heading">Products</p>
          {PRODUCTS.map((p) => (
            <NextLink
              key={p.key}
              href={p.prefix}
              role="menuitem"
              className={`product-switcher-item${p.key === current?.key ? " is-current" : ""}`}
            >
              <ProductIcon product={p.key} size={32} />
              <span className="product-switcher-text">
                <span className="product-switcher-title">
                  {p.name}
                  {p.badge && <NewBadge>{p.badge}</NewBadge>}
                </span>
                <span className="product-switcher-description">{p.description}</span>
              </span>
            </NextLink>
          ))}
        </div>
      )}
    </div>
  );
};
