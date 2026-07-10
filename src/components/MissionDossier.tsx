"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MISSIONS } from "@/lib/missions";
import MissionVisual from "@/components/MissionVisual";
import MagneticButton from "@/components/MagneticButton";
import { getLenis } from "@/lib/scroll";

/** Anywhere in the app: openMission("MSN-03") pops the full mission file. */
export function openMission(id: string) {
  window.dispatchEvent(new CustomEvent("vx:open-mission", { detail: id }));
}

const stagger = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.25 + i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

/**
 * The Mission File: a full-screen dossier that slides up when any project
 * is selected — complete brief, flight path, deliverables, results and a
 * structured mission-data panel. Esc / backdrop / × closes; ‹ › navigates.
 */
export default function MissionDossier() {
  const [openId, setOpenId] = useState<string | null>(null);
  const index = MISSIONS.findIndex((m) => m.id === openId);
  const mission = index >= 0 ? MISSIONS[index] : null;

  const close = useCallback(() => setOpenId(null), []);
  const go = useCallback(
    (dir: 1 | -1) => {
      if (index < 0) return;
      const next = (index + dir + MISSIONS.length) % MISSIONS.length;
      setOpenId(MISSIONS[next].id);
    },
    [index]
  );

  useEffect(() => {
    const onOpen = (e: Event) => setOpenId((e as CustomEvent<string>).detail);
    window.addEventListener("vx:open-mission", onOpen);
    return () => window.removeEventListener("vx:open-mission", onOpen);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (openId) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      getLenis()?.start();
      document.body.style.overflow = "";
    };
  }, [openId, close, go]);

  return (
    <AnimatePresence>
      {mission && (
        <motion.div
          key="dossier-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[150] bg-carbon/80"
          onClick={close}
        >
          <motion.div
            key={mission.id}
            initial={{ y: "6%", opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: "6%", opacity: 0, scale: 0.985 }}
            transition={{ type: "spring", stiffness: 210, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="absolute inset-x-0 bottom-0 top-4 overflow-y-auto rounded-t-3xl border border-ivory/15 bg-carbon md:inset-x-6 lg:inset-x-12"
          >
            {/* ── Top bar ─────────────────────────────────────────── */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ivory/10 bg-carbon px-5 py-4 md:px-10">
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-black tracking-widest text-ivory/40">
                  {mission.id} · MISSION FILE
                </span>
                <span className="hidden rounded-full border border-ivory/40 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.25em] text-ivory sm:block">
                  {mission.status}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => go(-1)}
                  data-cursor="Prev"
                  aria-label="Previous mission"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-ivory"
                >
                  ←
                </button>
                <button
                  onClick={() => go(1)}
                  data-cursor="Next"
                  aria-label="Next mission"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-ivory"
                >
                  →
                </button>
                <button
                  onClick={close}
                  data-cursor="Close"
                  aria-label="Close mission file"
                  className="ml-1 flex h-10 w-10 items-center justify-center rounded-full bg-ivory font-bold text-carbon"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* ── Content ─────────────────────────────────────────── */}
            <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 md:px-10">
              {/* Title */}
              <motion.div variants={stagger} custom={0} initial="hidden" animate="show">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-grey">
                  {mission.category} · {mission.client}
                </p>
                <h2 className="font-display mt-3 max-w-3xl text-3xl font-black uppercase leading-[1.02] text-ivory md:text-6xl">
                  {mission.title}
                </h2>
                <p className="mt-3 text-sm font-bold uppercase tracking-[0.18em] text-grey">
                  {mission.pun}
                </p>
              </motion.div>

              {/* Visual band */}
              <motion.div
                variants={stagger}
                custom={1}
                initial="hidden"
                animate="show"
                className="mt-10 h-56 rounded-2xl border border-ivory/10 bg-[#101010] md:h-72"
              >
                <MissionVisual type={mission.visual} />
              </motion.div>

              {/* Brief + data panel */}
              <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.6fr_1fr]">
                <div className="space-y-12">
                  <motion.div variants={stagger} custom={2} initial="hidden" animate="show">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.35em] text-grey">
                      Mission overview
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-ivory/85 md:text-lg">
                      {mission.detail.overview}
                    </p>
                  </motion.div>

                  <motion.div variants={stagger} custom={3} initial="hidden" animate="show">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.35em] text-grey">
                      The objective
                    </h3>
                    <p className="mt-4 border-l-2 border-ivory/40 pl-5 text-base leading-relaxed text-grey">
                      {mission.detail.objective}
                    </p>
                  </motion.div>

                  <motion.div variants={stagger} custom={4} initial="hidden" animate="show">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.35em] text-grey">
                      Flight path
                    </h3>
                    <div className="mt-5 space-y-5">
                      {mission.detail.flightPath.map((step, i) => (
                        <div key={step.phase} className="flex gap-4">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ivory/30 font-display text-xs font-black text-ivory">
                            {i + 1}
                          </span>
                          <div>
                            <div className="font-display text-sm font-extrabold uppercase tracking-wide text-ivory">
                              {step.phase}
                            </div>
                            <p className="mt-1 text-sm leading-relaxed text-grey">{step.copy}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div variants={stagger} custom={5} initial="hidden" animate="show">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.35em] text-grey">
                      What we delivered
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {mission.detail.deliverables.map((d) => (
                        <span
                          key={d}
                          className="rounded-full border border-ivory/20 px-4 py-2 text-xs font-semibold text-ivory/80"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Mission data panel — client/company/etc. Edit in lib/missions.ts */}
                <motion.aside
                  variants={stagger}
                  custom={3}
                  initial="hidden"
                  animate="show"
                  className="h-fit rounded-2xl border border-ivory/12 bg-[#101010] p-6 lg:sticky lg:top-24"
                >
                  <h3 className="text-[10px] font-black uppercase tracking-[0.35em] text-grey">
                    Mission data
                  </h3>
                  <dl className="mt-5 space-y-4">
                    {mission.detail.data.map((row) => (
                      <div key={row.label} className="flex justify-between gap-4 border-b border-ivory/8 pb-3">
                        <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-grey">
                          {row.label}
                        </dt>
                        <dd className="text-right text-sm text-ivory">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <h4 className="mt-6 text-[10px] font-black uppercase tracking-[0.35em] text-grey">
                    Crew · Visionary X by IPG
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {mission.detail.crew.map((c) => (
                      <li key={c} className="flex items-center gap-2.5 text-sm text-ivory/85">
                        <span className="h-1 w-1 rounded-full bg-ivory" />
                        {c}
                      </li>
                    ))}
                  </ul>
                  {mission.link && (
                    <a
                      href={mission.link}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="Visit"
                      className="mt-6 block rounded-full bg-ivory py-3 text-center text-xs font-bold uppercase tracking-[0.16em] text-carbon"
                    >
                      Visit live ↗
                    </a>
                  )}
                </motion.aside>
              </div>

              {/* Results band */}
              <motion.div
                variants={stagger}
                custom={6}
                initial="hidden"
                animate="show"
                className="mt-14 rounded-2xl border border-ivory/12 p-7 md:p-9"
              >
                <h3 className="text-[10px] font-black uppercase tracking-[0.35em] text-grey">
                  Telemetry — the results
                </h3>
                <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-4">
                  {mission.detail.results.map((r) => (
                    <div key={r.l}>
                      <div className="font-display text-3xl font-black text-ivory md:text-4xl">
                        {r.v}
                      </div>
                      <div className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-grey">
                        {r.l}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Next mission */}
              <motion.div
                variants={stagger}
                custom={7}
                initial="hidden"
                animate="show"
                className="mt-12 flex items-center justify-between"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-grey">
                  {index + 1} / {MISSIONS.length}
                </span>
                <MagneticButton
                  onClick={() => go(1)}
                  data-cursor="Next"
                  className="rounded-full border border-ivory/30 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-ivory hover:text-carbon"
                >
                  Next mission: {MISSIONS[(index + 1) % MISSIONS.length].id} →
                </MagneticButton>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
