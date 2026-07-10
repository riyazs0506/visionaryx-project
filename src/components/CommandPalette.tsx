"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MISSIONS } from "@/lib/missions";
import { openMission } from "@/components/MissionDossier";
import { scrollToSection } from "@/lib/scroll";
import { SITE } from "@/lib/site";

type Command = {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
};

/** Anywhere in the app: openPalette() summons Mission Control. */
export function openPalette() {
  window.dispatchEvent(new Event("vx:open-palette"));
}

/**
 * Mission Control — a ⌘K / Ctrl+K command palette over the whole site:
 * fuzzy-find any project, jump to sections, launch external links.
 */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<Command[]>(
    () => [
      ...MISSIONS.map((m) => ({
        id: m.id,
        label: `${m.id} — ${m.title}`,
        hint: "Open mission file",
        keywords: `${m.category} ${m.client} ${m.pun}`.toLowerCase(),
        run: () => openMission(m.id),
      })),
      {
        id: "go-missions",
        label: "Browse the mission index",
        hint: "Go to section",
        keywords: "projects grid all missions portfolio work",
        run: () => scrollToSection("#missions"),
      },
      {
        id: "go-workflow",
        label: "View the flight plan",
        hint: "Go to section",
        keywords: "workflow process steps how we work",
        run: () => scrollToSection("#workflow"),
      },
      {
        id: "go-cta",
        label: "Start a project",
        hint: "Go to section",
        keywords: "contact hire book call cta start",
        run: () => scrollToSection("#cta"),
      },
      {
        id: "main-site",
        label: "Visit the main Visionary X site",
        hint: "External ↗",
        keywords: "website home visionaryx live main",
        run: () => window.open(SITE.mainSite, "_blank"),
      },
      {
        id: "email",
        label: `Email us — ${SITE.email}`,
        hint: "Mail",
        keywords: "contact email mail reach",
        run: () => {
          window.location.href = `mailto:${SITE.email}`;
        },
      },
    ],
    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.keywords.includes(q)
    );
  }, [commands, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setIndex(0);
  }, []);

  const runCommand = useCallback(
    (c: Command | undefined) => {
      if (!c) return;
      close();
      // Let the palette exit before the action lands
      setTimeout(c.run, 120);
    },
    [close]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        setQuery("");
        setIndex(0);
      }
    };
    const onOpen = () => {
      setOpen(true);
      setQuery("");
      setIndex(0);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("vx:open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("vx:open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const onQueryChange = (value: string) => {
    setQuery(value);
    setIndex(0);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    }
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(results[index]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[220] flex items-start justify-center bg-carbon/80 px-4 pt-[16vh]"
          onClick={close}
        >
          <motion.div
            initial={{ scale: 0.96, y: -14, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: -14, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-ivory/15 bg-[#101010] shadow-[0_30px_80px_rgba(0,0,0,0.7)]"
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-ivory/10 px-5 py-4">
              <span className="flex h-2 w-2 rounded-full bg-ivory">
                <span className="h-full w-full animate-ping rounded-full bg-ivory/60" />
              </span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Search missions, sections, actions…"
                className="w-full bg-transparent text-sm text-ivory outline-none placeholder:text-ivory/30"
                aria-label="Mission Control command search"
              />
              <span className="rounded border border-ivory/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-grey">
                esc
              </span>
            </div>

            {/* Results */}
            <div data-lenis-prevent className="max-h-[46vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <p className="px-4 py-8 text-center text-sm text-grey">
                  No signal on that frequency. Try another term.
                </p>
              )}
              {results.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => runCommand(c)}
                  onMouseEnter={() => setIndex(i)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-left transition-colors ${
                    i === index ? "bg-ivory text-carbon" : "text-ivory"
                  }`}
                >
                  <span className="truncate text-sm font-semibold">{c.label}</span>
                  <span
                    className={`shrink-0 text-[9px] font-bold uppercase tracking-[0.2em] ${
                      i === index ? "text-carbon/60" : "text-grey"
                    }`}
                  >
                    {c.hint}
                  </span>
                </button>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center gap-4 border-t border-ivory/10 px-5 py-3 text-[9px] font-bold uppercase tracking-[0.2em] text-grey">
              <span>↑↓ Navigate</span>
              <span>↵ Engage</span>
              <span className="ml-auto">VX Mission Control</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
