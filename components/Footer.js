import React from "react";
import Image from "next/image";
import Link from "next/link";

// Footer as designed in Figma ("Web 2026", 07 · Docs homepage): logo, Documentation,
// Community and More, then a rule and the copyright. Footer links have no hover.

const ExternalLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
    {children}
    <img src="/docs/docs-home/external-light.svg" alt="" width={16} height={16} className="light-only" />
    <img src="/docs/docs-home/external-dark.svg" alt="" width={16} height={16} className="dark-only" />
  </a>
);

// Docs pages are Next links; everything else opens in a new tab.
const COLUMNS = [
  {
    title: "Documentation",
    links: [
      { title: "Get started", href: "/database/getting-started" },
      { title: "Migrate data", href: "/database/data-migration" },
      { title: "Query data", href: "/database/querying" },
      { title: "Create an app", href: "/database/client-libraries" },
      { title: "Visualize data", href: "/database/memgraph-lab" },
      { title: "Use advanced algorithms", href: "/database/advanced-algorithms" },
    ],
  },
  {
    title: "Community",
    links: [
      { title: "Discord", href: "https://discord.gg/memgraph", external: true },
      { title: "Stack Overflow", href: "https://stackoverflow.com/questions/tagged/memgraphdb", external: true },
      { title: "Twitter", href: "https://twitter.com/memgraphdb", external: true },
    ],
  },
  {
    title: "More",
    links: [
      { title: "Memgraph Cloud", href: "https://cloud.memgraph.com/login", external: true },
      { title: "GitHub", href: "https://github.com/memgraph/memgraph", external: true },
      { title: "YouTube", href: "https://www.youtube.com/channel/UCZ3HOJvHGxtQ_JHxOselBYg", external: true },
    ],
  },
];

const Footer = () => {
  return (
    <div className="whole-footer-wrapper">
      <footer className="bg-[#F9F9F9] text-[#231F20] dark:bg-[#2B2627] dark:text-[#F9F9F9]">
        <div className="mx-auto flex max-w-[1127px] flex-col gap-10 px-10 pb-[45px] pt-14 lg:flex-row lg:gap-0 lg:px-0 lg:pt-[107px]">
          <a href="https://memgraph.com" className="block h-[56px] w-[162px] shrink-0 lg:mr-[224px]">
            <Image
              className="bg-[url('/docs/memgraph-logo-footer.svg')] dark:bg-[url('/docs/memgraph-logo-footer-dark.svg')]"
              src="/docs/memgraph-logo-background.png"
              alt="Memgraph Logo"
              width="162"
              height="56"
            />
          </a>
          <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
            {COLUMNS.map((col) => (
              <div key={col.title} className="flex w-[193px] flex-col">
                <div className="text-[18px] font-medium leading-[31px]">{col.title}</div>
                <ul className="mt-[15px] flex flex-col gap-3 text-[16px] leading-[31px]">
                  {col.links.map((l) => (
                    <li key={l.title} className="whitespace-nowrap">
                      {l.external ? <ExternalLink href={l.href}>{l.title}</ExternalLink> : <Link href={l.href}>{l.title}</Link>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t-[0.5px] border-[#BAB8BB] dark:border-[#4A4445]">
          <p className="mx-auto max-w-[1148px] px-10 py-[10px] pb-[24px] text-[11px] text-[#646265] dark:text-[#BAB8BB] lg:px-[10px]">
            Copyright © {new Date().getFullYear()} Memgraph
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
