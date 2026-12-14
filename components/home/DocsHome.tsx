import { DM_Mono } from "next/font/google";
import NextLink from "next/link";
import AlgoliaSearch from "../algolia-search/AlgoliaSearch";
import { NewBadge } from "../icons/MemgraphLogo";
import ProductIcon, { type ProductKey } from "./ProductIcon";

// Product tabs preview: the docs home at /docs, as designed in Figma ("Web 2026",
// 07 · Docs homepage): hero with search, one card per product, what's new, tools and
// where to get help. Colors not in Tailwind's palette are the brand tokens from
// styles/globals.css; hover styles follow the design's "Hover states" frames.

const dmMono = DM_Mono({ subsets: ["latin"], weight: "400" });

type Product = {
  key: ProductKey;
  name: string;
  href: string;
  explore: string;
  text: string;
  audience: string;
  badge?: string;
  border: string;
  accent: string;
  links: { title: string; href: string }[];
};

const PRODUCTS: Product[] = [
  {
    key: "db",
    name: "Memgraph DB",
    href: "/database",
    explore: "Explore Memgraph docs",
    text: "The in-memory graph database for real-time AI: GraphRAG, AI memory, agents and graph analytics.",
    audience: "For developers and operators",
    border: "border-[#FFC500]",
    accent: "linear-gradient(90deg, #FFC500 0%, #DD2222 50.5%, #8C0082 100%)",
    links: [
      { title: "Quick start", href: "/database/getting-started" },
      { title: "Import your data", href: "/database/data-migration" },
      { title: "Build AI applications", href: "/database/ai-ecosystem" },
    ],
  },
  {
    key: "zero",
    name: "Memgraph Zero",
    href: "/memgraph-zero",
    explore: "Explore Zero docs",
    text: "Query data where it lives. Run graph queries over PostgreSQL, ClickHouse, Snowflake and data lakes, without moving it.",
    audience: "For data and platform engineers",
    border: "border-[#FF0097]",
    accent: "linear-gradient(90deg, #FF0097 0%, #DD2222 50%, #8C0082 100%)",
    links: [
      { title: "Quick start", href: "/memgraph-zero/memgql/quick-start" },
      { title: "Connect your data", href: "/memgraph-zero/memgql/connect" },
      { title: "Give AI agents access", href: "/memgraph-zero/memgql/use-cases/agentic" },
    ],
  },
  {
    key: "lore",
    name: "Memgraph Lore",
    href: "/memgraph-lore",
    explore: "Explore Lore docs",
    text: "The graph intelligence workspace. Ask questions in plain language, follow the evidence and turn findings into reports.",
    audience: "For analysts and investigators",
    badge: "New",
    border: "border-[#C84B0F]",
    accent: "#C84B0F",
    // The Lore pages as they are on main (Lore docs, #1984).
    links: [
      { title: "Install Lore", href: "/memgraph-lore/get-started" },
      { title: "Connect your data", href: "/memgraph-lore/connect" },
      { title: "Ask your first question", href: "/memgraph-lore/ask-questions" },
    ],
  },
];

const NEWS: { title: string; text: string; link: string; href: string; icon?: ProductKey }[] = [
  {
    icon: "lore",
    title: "Memgraph Lore is here",
    text: "The graph intelligence workspace. Install it, connect your data and ask your first question in minutes.",
    link: "Get started with Lore",
    href: "/memgraph-lore/get-started",
  },
  {
    title: "Connect your AI assistant",
    text: "Search the docs from Claude, Cursor or VS Code with the Memgraph docs MCP server. No API key needed.",
    link: "Set up the MCP server",
    href: "/database/getting-started/coding-with-ai/docs-mcp",
  },
  {
    title: "Release notes",
    text: "See what changed in the latest Memgraph, Zero and Lore releases.",
    link: "Read release notes",
    href: "/database/release-notes",
  },
];

const TOOLS = [
  { title: "Memgraph Lab", href: "/database/memgraph-lab" },
  { title: "Memgraph Agent", href: "/database/memgraph-agent" },
];

const HELP = [
  { title: "Open an issue on GitHub", href: "https://github.com/memgraph/memgraph/issues" },
  { title: "Ask on Discord", href: "https://discord.gg/memgraph" },
];

// Gradient link text: brand gradient in light mode, secondary (orange to yellow) in dark.
const GRADIENT_TEXT =
  "bg-clip-text text-transparent bg-[linear-gradient(90deg,#DC2223_0%,#720096_100%)] dark:bg-[linear-gradient(90deg,#FFC500_0%,#FB6E00_100%)]";

// "Explore … →": the arrow moves 2 px right on hover.
const ArrowLink = ({ children }: { children: string }) => (
  <span className={`arrow-link text-base font-semibold leading-6 ${GRADIENT_TEXT}`}>
    {children}
    <span className="ml-2 inline-block transition-transform duration-150 group-hover:translate-x-[2px]">→</span>
  </span>
);

const Heading = ({ children }: { children: string }) => (
  <h2 className="w-full border-b border-[#F9F9F9] pb-[5px] text-[32px] font-medium leading-10 text-[#231F20] dark:border-[#4A4445] dark:text-[#F9F9F9]">
    {children}
  </h2>
);

const Intro = ({ children }: { children: string }) => (
  <p className="mt-4 max-w-[832px] text-base leading-6 text-[#646265] dark:text-[#BAB8BB]">{children}</p>
);

// Tool and help cards: a gradient at 20% on hover (light), #646265 (dark).
const LinkCard = ({ title, href }: { title: string; href: string }) => {
  const external = href.startsWith("http");
  const className =
    "group flex items-center gap-[7.2px] rounded border border-[#E6E6E6] px-[17px] pb-[17px] pt-4 text-base font-medium leading-6 text-[#231F20] transition-colors hover:bg-[linear-gradient(149deg,rgba(255,197,0,0.2)_8%,rgba(220,34,35,0.2)_40.92%,rgba(114,0,150,0.2)_88%)] dark:border-[#4A4445] dark:text-[#F9F9F9] dark:hover:bg-[#646265] dark:hover:bg-none";
  const body = (
    <>
      {title}
      <span className="w-4 opacity-0 transition group-hover:translate-x-[2px] group-hover:opacity-100" aria-hidden="true">
        →
      </span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <NextLink href={href} className={className}>
      {body}
    </NextLink>
  );
};

export default function DocsHome() {
  return (
    <div className="docs-home -mt-4">
      {/* Hero */}
      <section className="flex min-h-[458px] flex-col items-center justify-center gap-5 px-6 text-center">
        <span className="flex items-center gap-[10px] rounded-xl border border-[#FF7300] bg-[linear-gradient(166deg,rgba(255,115,0,0.04)_0%,rgba(221,34,34,0.04)_100%)] px-4 py-2 dark:border-[#FFC500]">
          <img src="/docs/docs-home/badge-dot.svg" alt="" width={14} height={14} className="block" />
          <span
            className={`${dmMono.className} bg-clip-text text-sm uppercase leading-5 tracking-[1.4px] text-transparent bg-[linear-gradient(172deg,#FF7300_13.8%,#DD2222_86.4%)] dark:bg-[linear-gradient(170deg,#FFC500_0%,#DD2222_109.7%)]`}
          >
            Memgraph documentation
          </span>
        </span>
        <h1 className="text-[44px] font-semibold leading-[52px] text-[#231F20] dark:text-[#F9F9F9] sm:text-[60px] sm:leading-[68px]">
          Build with Memgraph
        </h1>
        <p className="text-lg leading-7 text-[#646265] dark:text-[#BAB8BB]">
          Guides, references and release notes for Memgraph, Memgraph Zero and Memgraph Lore.
        </p>
        <AlgoliaSearch hero className="w-full max-w-[560px] text-left" />
      </section>

      <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-8 xl:px-0">
        {/* Products */}
        <Heading>Pick your product</Heading>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <div
              key={p.key}
              className={`relative flex min-h-[451px] flex-col gap-4 overflow-hidden rounded-lg border bg-white px-6 pb-6 pt-7 shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#F9F9F9] dark:border-[#4A4445] dark:bg-[#2B2627] dark:shadow-none dark:hover:bg-[#3A3536] ${p.border}`}
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-2" style={{ background: p.accent }} />
              <ProductIcon product={p.key} />
              <NextLink href={p.href} className="flex items-center gap-[10px]">
                <span className="text-[22px] font-semibold leading-[30px] text-[#231F20] dark:text-[#F9F9F9]">{p.name}</span>
                {p.badge && <NewBadge>{p.badge}</NewBadge>}
              </NextLink>
              <p className="text-base leading-6 text-[#646265] dark:text-[#BAB8BB]">{p.text}</p>
              <p className="text-sm font-medium leading-[21px] text-[#231F20] dark:text-[#F9F9F9]">{p.audience}</p>
              <hr className="border-[#E6E6E6] dark:border-[#4A4445]" />
              <ul className="flex flex-col gap-3">
                {p.links.map((l) => (
                  <li key={l.title}>
                    <NextLink
                      href={l.href}
                      className="text-base font-medium leading-6 text-[#231F20] hover:text-[#8C0082] dark:text-[#F9F9F9] dark:hover:bg-[linear-gradient(90deg,#FFC500_0%,#FB6E00_100%)] dark:hover:bg-clip-text dark:hover:text-transparent"
                    >
                      {l.title}
                    </NextLink>
                  </li>
                ))}
              </ul>
              <NextLink href={p.href} className="group mt-auto pt-0">
                <ArrowLink>{p.explore}</ArrowLink>
              </NextLink>
            </div>
          ))}
        </div>

        {/* What's new */}
        <div className="mt-16">
          <Heading>What's new</Heading>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {NEWS.map((n) => (
            <NextLink
              key={n.title}
              href={n.href}
              className="news-card group flex min-h-[259px] flex-col gap-3 rounded-lg border border-[#E6E6E6] bg-[#F9F9F9] p-6 transition-colors hover:border-[#231F20] hover:bg-[#231F20] dark:border-[#4A4445] dark:bg-[#3A3536] dark:hover:border-[#231F20] dark:hover:bg-[#231F20]"
            >
              {n.icon && <ProductIcon product={n.icon} />}
              <span className="text-lg font-semibold leading-[26px] text-[#231F20] group-hover:text-[#F9F9F9] dark:text-[#F9F9F9]">
                {n.title}
              </span>
              <span className="text-base leading-6 text-[#646265] group-hover:text-[#BAB8BB] dark:text-[#BAB8BB]">{n.text}</span>
              <span className="mt-auto">
                <ArrowLink>{n.link}</ArrowLink>
              </span>
            </NextLink>
          ))}
        </div>

        {/* Tools */}
        <div className="mt-16">
          <Heading>Tools</Heading>
        </div>
        <Intro>
          Write queries and explore graphs visually in Memgraph Lab, or let Memgraph Agent query, import data and
          troubleshoot from your terminal.
        </Intro>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {TOOLS.map((t) => (
            <LinkCard key={t.href} {...t} />
          ))}
        </div>

        {/* Help */}
        <div className="mt-16">
          <Heading>Get help</Heading>
        </div>
        <Intro>Stuck or found a bug? Open an issue on GitHub, or ask Memgraph engineers and other users on Discord.</Intro>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {HELP.map((h) => (
            <LinkCard key={h.href} {...h} />
          ))}
        </div>
      </div>
    </div>
  );
}
