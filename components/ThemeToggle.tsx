import { useTheme } from "nextra-theme-docs";
import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "./NavIcons";

// One-click light/dark button in the navbar, styled like the GitHub and
// Discord icons next to it (.nav-icon in globals.css).
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  const label = dark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      className="nextra-focus nav-icon"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={label}
      title={label}
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
