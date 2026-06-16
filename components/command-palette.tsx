"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { nav, links } from "@/lib/content";

type Cmd = { id: string; label: string; hint: string; keywords: string; run: () => void };

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
function open(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export function CommandPalette() {
  const [isOpen, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<Cmd[]>(
    () => [
      ...nav.map((n) => ({
        id: `go-${n.id}`,
        label: `Go to ${n.label}`,
        hint: n.index,
        keywords: `${n.label} ${n.id} section navigate`,
        run: () => scrollTo(n.id),
      })),
      { id: "top", label: "Back to top", hint: "↑", keywords: "home hero top", run: () => scrollTo("top") },
      { id: "resume", label: "Open résumé (PDF)", hint: "↗", keywords: "resume cv pdf download", run: () => open(links.resume) },
      { id: "github", label: "GitHub", hint: "↗", keywords: "github code repos source", run: () => open(links.github) },
      { id: "linkedin", label: "LinkedIn", hint: "↗", keywords: "linkedin profile connect", run: () => open(links.linkedin) },
      { id: "leetcode", label: "LeetCode", hint: "↗", keywords: "leetcode dsa problems", run: () => open(links.leetcode) },
      { id: "email", label: "Copy / send email", hint: "✉", keywords: "email contact mail reach", run: () => open(links.email) },
    ],
    [],
  );

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return commands;
    return commands.filter((c) => (c.label + " " + c.keywords).toLowerCase().includes(s));
  }, [q, commands]);

  const close = useCallback(() => {
    setOpen(false);
    setQ("");
    setActive(0);
  }, []);

  // global shortcuts + external open event
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        close();
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("cmdk:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("cmdk:open", onOpen);
    };
  }, [close]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 0);
  }, [isOpen]);
  useEffect(() => setActive(0), [q]);

  if (!isOpen) return null;

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[active]?.run();
      close();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-bg/70 px-4 pt-[18vh] backdrop-blur-sm"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-line-bright bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-line px-4">
          <span className="font-mono text-sm text-accent">⌘</span>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onListKey}
            placeholder="jump to a section, open a link…"
            className="w-full bg-transparent py-3.5 font-mono text-sm text-text outline-none placeholder:text-faint"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.65rem] text-faint">esc</kbd>
        </div>
        <ul className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 && (
            <li className="px-3 py-6 text-center font-mono text-sm text-faint">no matches</li>
          )}
          {filtered.map((c, i) => (
            <li key={c.id}>
              <button
                onMouseEnter={() => setActive(i)}
                onClick={() => {
                  c.run();
                  close();
                }}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left font-mono text-sm transition-colors ${
                  i === active ? "bg-accent/15 text-text" : "text-muted"
                }`}
              >
                <span>{c.label}</span>
                <span className="text-faint">{c.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
