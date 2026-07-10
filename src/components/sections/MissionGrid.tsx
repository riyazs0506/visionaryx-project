"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORIES, MISSIONS } from "@/lib/missions";
import MissionVisual from "@/components/MissionVisual";
import { openMission } from "@/components/MissionDossier";

const STATUS_STYLES: Record<string, string> = {
  LIVE: "border-ivory/60 text-ivory",
  "IN ORBIT": "border-ivory/30 text-grey",
  COMPLETED: "border-ivory/20 text-ivory/40",
};

/**
 * The full mission index: filter chips re-flow the deck with spring
 * layout animation; each card lifts and tilts toward the cursor on hover.
 */
export default function MissionGrid() {
  const [filter, setFilter] = useState("All");
  const visible = MISSIONS.filter(
    (m) => filter === "All" || m.category === filter
  );

  return (
    <section id="missions" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.4em] text-grey">
        Full mission index
      </p>
      <h2 className="font-display text-4xl font-extrabold uppercase leading-tight md:text-6xl">
        Every launch,
        <br />
        <span className="text-outline">logged.</span>
      </h2>

      {/* Filter chips */}
      <div className="mt-10 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            data-cursor="Filter"
            className={`relative rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
              filter === c
                ? "border-ivory bg-ivory text-carbon"
                : "border-ivory/20 text-grey hover:border-ivory/50 hover:text-ivory"
            }`}
          >
            {c}
            {c !== "All" && (
              <span className="ml-2 text-[10px] opacity-60">
                {MISSIONS.filter((m) => m.category === c).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Cards */}
      <motion.div layout className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((m) => (
            <motion.article
              key={m.id}
              layout
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              whileHover={{ y: -8, rotate: -0.4 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => openMission(m.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && openMission(m.id)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-ivory/12 bg-[#101010] transition-colors hover:border-ivory/30"
              data-cursor="Open file"
            >
              {/* Visual */}
              <div className="relative h-52 border-b border-ivory/10">
                <MissionVisual type={m.visual} />
                <span
                  className={`absolute right-4 top-4 rounded-full border px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.25em] ${STATUS_STYLES[m.status]}`}
                >
                  {m.status}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-sm font-black text-ivory/25">{m.id}</span>
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-grey">
                    {m.category}
                  </span>
                </div>
                <h3 className="font-display mt-2 text-xl font-extrabold uppercase leading-tight text-ivory">
                  {m.title}
                </h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.15em] text-grey">
                  {m.client}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-grey">{m.copy}</p>

                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-ivory/10 pt-4">
                  {m.stats.map((s) => (
                    <div key={s.l}>
                      <div className="font-display text-lg font-black text-ivory">{s.v}</div>
                      <div className="text-[9px] uppercase tracking-[0.18em] text-grey">{s.l}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-ivory/10 pt-4">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-grey transition-colors group-hover:text-ivory">
                    Open mission file
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-all group-hover:bg-ivory group-hover:text-carbon">
                    →
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
