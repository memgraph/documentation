import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { ThemeSwitch } from "nextra-theme-docs";

const ExternalLink = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="external-link">
      <span className="external-link-text">{children}</span>
      <Image
        src="/docs/external-link.svg"
        alt="External Link"
        width={16}
        height={17}
      />
    </a>
);

const Heading = ({ children }) => (
  <div className="mb-[3px] text-[#231F20] text-[18px] leading-[31px] font-medium dark:text-[#E6E6E6]">
    {children}
  </div>
);

const Item = ({ children }) => (
  <div className="whitespace-nowrap text-[#231F20] text-[16px] leading-[31px] font-normal dark:text-[#E6E6E6]">
    {children}
  </div>
);

// Docs pages are Next links; everything else opens in a new tab.
const COLUMNS = [
  {
    title: "Products",
    links: [
      { title: "Memgraph Database", href: "/database" },
      { title: "Memgraph Zero", href: "/memgraph-zero" },
      { title: "Memgraph Lore", href: "/memgraph-lore" },
    ],
  },
  {
    title: "Get started",
    links: [
      { title: "Quick start", href: "/database/getting-started" },
      { title: "Import your data", href: "/database/data-migration" },
      { title: "Build AI applications", href: "/database/ai-ecosystem" },
      { title: "Connect your AI assistant", href: "/database/getting-started/coding-with-ai" },
      { title: "llms.txt", href: "https://memgraph.com/docs/llms.txt", external: true },
    ],
  },
  {
    title: "Community",
    links: [
      { title: "Discord", href: "https://discord.gg/memgraph", external: true },
      { title: "GitHub", href: "https://github.com/memgraph/memgraph", external: true },
      { title: "Open an issue", href: "https://github.com/memgraph/memgraph/issues", external: true },
      { title: "X", href: "https://x.com/memgraphdb", external: true },
      { title: "LinkedIn", href: "https://www.linkedin.com/company/memgraph", external: true },
      { title: "YouTube", href: "https://www.youtube.com/channel/UCZ3HOJvHGxtQ_JHxOselBYg", external: true },
    ],
  },
  {
    title: "More",
    links: [
      { title: "memgraph.com", href: "https://memgraph.com", external: true },
      { title: "Blog", href: "https://memgraph.com/blog", external: true },
      { title: "Memgraph Cloud", href: "https://cloud.memgraph.com/login", external: true },
    ],
  },
];

const Footer = () => {
  // The docs home has no sidebar, so its light/dark switch lives here instead.
  const { pathname } = useRouter();
  return (
    <div className="whole-footer-wrapper">
      <footer className="flex flex-col pt-[56px] lg:pt-[107px] pb-[56px] px-[40px] lg:px-[156px] bg-[#F9F9F9] dark:bg-[#231F20] items-center">
        <div className="flex flex-col lg:flex-row gap-[40px] lg:gap-[64px] mb-[45px]">
          <div className="flex flex-col shrink-0 lg:mr-[40px] w-[162px] h-[56px]">
            <a href="https://memgraph.com">
              <Image className="bg-[url('/docs/memgraph-logo-footer.svg')] dark:bg-[url('/docs/memgraph-logo-footer-dark.svg')]"
                src="/docs/memgraph-logo-background.png"
                alt="Memgraph Logo"
                width="162"
                height="56"
              />
            </a>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-[12px]">
              <Heading>{col.title}</Heading>
              {col.links.map((l) => (
                <Item key={l.title}>
                  {l.external ? <ExternalLink href={l.href}>{l.title}</ExternalLink> : <Link href={l.href}>{l.title}</Link>}
                </Item>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-row items-center gap-4 text-[11px] text-[#646265] font-normal dark:text-[#E6E6E6]">
          {pathname === "/" && <ThemeSwitch />}
          Copyright © {new Date().getFullYear()} Memgraph
        </div>
      </footer>
    </div>
  );
};

export default Footer;
