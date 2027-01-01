import React from "react";
import { DocsThemeConfig } from "nextra-theme-docs";
import AlgoliaSearch from "./components/algolia-search/AlgoliaSearch";
import ConnectAI from "./components/connect-ai/ConnectAI";
import Footer from "./components/Footer";
import ThemeToggle from "./components/ThemeToggle";
import { HeadComponent } from "./components/HeadComponent";
import { MemgraphLogo } from "./components/icons/MemgraphLogo";
import { DiscordIcon, GitHubIcon } from "./components/NavIcons";

const config: DocsThemeConfig = {
  logo: MemgraphLogo,
  // The light/dark switch is a button in the navbar (ThemeToggle), so Nextra's
  // own select at the bottom of the sidebar is off. Dark mode itself still works.
  darkMode: false,
  // Product tabs preview: the logo is the product switcher button, so Nextra doesn't wrap it in a link.
  logoLink: false,
  project: {
    link: "https://github.com/memgraph/memgraph",
    icon: <GitHubIcon />,
  },
  chat: {
    link: "https://discord.gg/memgraph",
    icon: <DiscordIcon />,
  },
  search: {
    component: AlgoliaSearch,
  },
  navbar: {
    extraContent: (
      <>
        <ThemeToggle />
        <ConnectAI />
      </>
    ),
  },
  docsRepositoryBase: "https://github.com/memgraph/documentation/tree/main",
  footer: { component: Footer},
  head: HeadComponent,
  sidebar: {
    defaultMenuCollapseLevel: 1,
    autoCollapse: true,
    toggleButton: false
  },
  navigation: true,
  gitTimestamp: true,
  backgroundColor: { light: "#FFFFFF", dark: "#231F20" },
};

export default config;