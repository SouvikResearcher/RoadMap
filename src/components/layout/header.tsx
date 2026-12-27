"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { CommandSearch } from "@/components/search/command-search";

const links = [
  { href: "/", label: "Home" },
  { href: "/roadmap/", label: "Roadmap" },
  { href: "/resources/", label: "Resources" },
  { href: "/projects/", label: "Projects" },
  { href: "/dashboard/", label: "Dashboard" },
];

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [searching, setSearching] = useState(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href.slice(0, -1)));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearching((open) => !open);
      }
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  const icon = "btn !min-h-10 !px-2.5";

  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-40 border-b border-line bg-ink/95">
        <div className="wrap flex h-16 items-center justify-between gap-3">
          <Link href="/" className="display flex items-center gap-2.5 text-xl">
            <span aria-hidden className="size-2.5 rotate-45 bg-blue" />
            AI Engineer Roadmap
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? "page" : undefined} className={`relative px-3 py-5 text-sm transition-colors hover:text-paper ${isActive(link.href) ? "text-paper" : "text-muted"}`}>
                {link.label}
                {isActive(link.href) && <motion.span layoutId="nav" className="absolute inset-x-3 -bottom-px h-0.5 bg-blue" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setSearching(true)} className={icon} aria-label="Search (Ctrl or Command K)">
              <Search size={17} />
              <kbd className="hidden font-mono text-xs text-muted xl:inline">Ctrl K</kbd>
            </button>
            <button onClick={toggleTheme} className={icon} aria-label="Switch between dark and light theme">
              <Sun size={17} className="hidden [[data-theme=light]_&]:block" />
              <Moon size={17} className="[[data-theme=light]_&]:hidden" />
            </button>
            <button onClick={() => setMenu(!menu)} className={`${icon} lg:!hidden`} aria-expanded={menu} aria-controls="mobile-menu" aria-label="Menu">
              {menu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line lg:hidden">
            <div className="wrap max-h-[calc(100vh-4rem)] overflow-y-auto py-2">
              {links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMenu(false)} aria-current={isActive(link.href) ? "page" : undefined} className={`block border-b border-line py-3 last:border-0 ${isActive(link.href) ? "text-blue" : ""}`}>
                  {link.label}
                </Link>
              ))}
              <div className="grid grid-cols-6 gap-2 py-3" aria-label="Jump to a roadmap step">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <Link key={n} href={`/roadmap/step-${n}/`} onClick={() => setMenu(false)} aria-label={`Step ${n}`} className="btn !px-0">{n}</Link>
                ))}
              </div>
            </div>
          </nav>
        )}
      </header>
      <CommandSearch open={searching} onOpenChange={setSearching} />
    </MotionConfig>
  );
}
