"use client";

import { useEffect, useState } from "react";
import { nav, profile, links } from "@/lib/content";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
          <span className="font-mono text-sm tracking-tight text-text">
            {profile.shortName.toLowerCase().replace(" ", ".")}
          </span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="group flex items-center gap-1.5 font-mono text-[0.8rem] text-muted transition-colors hover:text-text"
              >
                <span className="text-faint transition-colors group-hover:text-accent">{item.index}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("cmdk:open"))}
            aria-label="Open command palette"
            className="hidden items-center gap-1.5 rounded border border-line bg-surface px-2.5 py-1.5 font-mono text-[0.72rem] text-faint transition-colors hover:border-accent hover:text-accent sm:flex"
          >
            <span className="text-text">⌘</span>K
          </button>
          <a
            href={links.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded border border-line bg-surface px-3 py-1.5 font-mono text-[0.78rem] text-muted transition-colors hover:border-accent hover:text-accent"
          >
            résumé ↗
          </a>
        </div>
      </nav>
    </header>
  );
}
