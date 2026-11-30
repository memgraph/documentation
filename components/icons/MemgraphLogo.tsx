import NextLink from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";

// Product tabs preview: the upper-left corner is a product switcher. One button
// shows the product you're in (logo, name and chevron) and opens a menu with
// every product; each menu item opens that product's overview. The docs home
// (/docs) belongs to no product, so there the button reads "Docs" and the menu
// marks "All products" as current.

type Product = {
  key: string;
  prefix: string;
  href: string;
  icon: string;
  alt: string;
  // Text beside the icon. Zero and Lore follow their brand lockup: "Memgraph"
  // Regular and the product name Bold.
  label: string;
  bold?: string;
  description: string;
};

const PRODUCTS: Product[] = [
  {
    key: "memgraph",
    prefix: "/database",
    href: "/database",
    icon: "/docs/memgraph-logo-navigation.svg",
    alt: "Memgraph Database logo",
    label: "Memgraph",
    bold: "Database",
    description: "The graph database for AI context and analytics",
  },
  {
    key: "zero",
    prefix: "/memgraph-zero",
    href: "/memgraph-zero",
    // The dark icon: both brands use it at 32 px and below, on any background.
    icon: "/docs/product-logos/zero-icon.svg",
    alt: "Memgraph Zero logo",
    label: "Memgraph",
    bold: "Zero",
    description: "Query data where it lives",
  },
  {
    key: "lore",
    prefix: "/memgraph-lore",
    href: "/memgraph-lore",
    // The dark icon: both brands use it at 32 px and below, on any background.
    icon: "/docs/product-logos/lore-icon.svg",
    alt: "Memgraph Lore logo",
    label: "Memgraph",
    bold: "Lore",
    description: "Graph intelligence workspace",
  },
];

const HOME: Product = {
  ...PRODUCTS[0],
  key: "home",
  href: "/",
  alt: "Memgraph logo",
  label: "Docs",
  bold: undefined,
  description: "",
};

const Logo = ({ product, height }: { product: Product; height: number }) => (
  <span className="_flex _items-center" style={{ gap: product.bold ? Math.round(height * 0.29) : 8 }}>
    <img src={product.icon} alt={product.alt} style={{ height, width: "auto" }} />
    {product.bold ? (
      // Brand lockup: text at 0.64 of the icon height.
      <span className="product-logo-label" style={{ fontSize: Math.round(height * 0.64), fontWeight: 400 }}>
        {product.label} <b style={{ fontWeight: 700 }}>{product.bold}</b>
      </span>
    ) : (
      <span className="product-logo-label" style={{ fontSize: height === 24 ? 17 : 14, fontWeight: 600 }}>
        {product.label}
      </span>
    )}
  </span>
);

export const MemgraphLogo = () => {
  const { pathname } = useRouter();
  // The docs home is neutral; every other page belongs to the product whose folder it is in.
  const current =
    pathname === "/"
      ? HOME
      : PRODUCTS.find((p) => pathname.startsWith(p.prefix)) ?? PRODUCTS[0];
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

  return (
    <div ref={ref} className="product-switcher">
      <button
        type="button"
        className="nextra-focus product-switcher-button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${current.key === "home" ? "Memgraph docs" : [current.label, current.bold].filter(Boolean).join(" ")}: switch product`}
        onClick={() => setOpen((o) => !o)}
      >
        <Logo product={current} height={24} />
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true"
          style={{ transform: open ? "rotate(180deg)" : undefined, transition: "transform 150ms" }}>
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div role="menu" className="product-switcher-menu">
          <NextLink
            href="/"
            role="menuitem"
            className={`product-switcher-item${current.key === "home" ? " is-current" : ""}`}
          >
            <span className="product-switcher-all">All products</span>
            <span className="product-switcher-description">Overview of the Memgraph docs</span>
          </NextLink>
          <div className="product-switcher-divider" />
          <p className="product-switcher-heading">Products</p>
          {PRODUCTS.map((p) => (
            <NextLink
              key={p.key}
              href={p.href}
              role="menuitem"
              className={`product-switcher-item${p.key === current.key ? " is-current" : ""}`}
            >
              <Logo product={p} height={20} />
              <span className="product-switcher-description">{p.description}</span>
            </NextLink>
          ))}
        </div>
      )}
    </div>
  );
};
