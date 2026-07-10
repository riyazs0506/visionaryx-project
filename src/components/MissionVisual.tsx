"use client";

import type { Mission } from "@/lib/missions";

/** Monochrome CSS artwork for each mission — no images, all vibes. */
export default function MissionVisual({ type }: { type: Mission["visual"] }) {
  if (type === "build") {
    // CGI skyline rising from the plot
    return (
      <div className="flex h-full w-full items-end justify-center gap-1.5 p-8">
        {[34, 58, 42, 76, 50, 88, 62, 40, 70, 30].map((h, i) => (
          <div
            key={i}
            className="vx-rise w-4 rounded-t-sm border border-ivory/25 bg-ivory/[0.06] md:w-5"
            style={{ height: `${h}%` }}
          >
            <div className="mx-auto mt-1 h-1 w-1/2 bg-ivory/20" />
          </div>
        ))}
      </div>
    );
  }
  if (type === "reel") {
    // Phone frame with a play pulse
    return (
      <div className="flex h-full w-full items-center justify-center p-6">
        <div className="relative flex h-[85%] w-32 items-center justify-center rounded-2xl border border-ivory/25 bg-ivory/[0.04] md:w-36">
          <div className="absolute top-2 h-1 w-10 rounded-full bg-ivory/20" />
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/40">
            <div className="ml-1 h-0 w-0 border-y-8 border-l-[14px] border-y-transparent border-l-ivory/80" />
          </div>
          <div className="absolute bottom-3 left-3 right-3 space-y-1.5">
            <div className="h-1 w-3/4 rounded bg-ivory/25" />
            <div className="h-1 w-1/2 rounded bg-ivory/15" />
          </div>
        </div>
      </div>
    );
  }
  if (type === "grid") {
    // Wall of ad variants
    return (
      <div className="grid h-full w-full grid-cols-3 gap-2 p-6">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-center rounded-md border border-ivory/15 bg-ivory/[0.04]"
          >
            <span className="font-display text-[9px] font-bold uppercase tracking-widest text-ivory/40">
              Var {String(i + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>
    );
  }
  if (type === "case") {
    // Case file with scanlines
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
        <div className="absolute inset-0 opacity-40 [background:repeating-linear-gradient(0deg,transparent,transparent_3px,rgba(251,250,247,0.05)_4px)]" />
        <div className="rotate-[-3deg] rounded-md border border-ivory/25 bg-carbon p-5 shadow-2xl">
          <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-grey">
            Case file · EP.04
          </div>
          <div className="font-display mt-1.5 text-2xl font-black uppercase text-ivory">
            Cold Static
          </div>
          <div className="mt-2.5 h-px w-full bg-ivory/20" />
          <div className="mt-2.5 space-y-1">
            {["Suspect: rendered", "Motive: engagement"].map((line) => (
              <div key={line} className="text-[10px] uppercase tracking-[0.18em] text-grey">
                {line}
              </div>
            ))}
          </div>
        </div>
        <div className="absolute right-5 top-5 rotate-12 rounded-sm border-2 border-ivory/50 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.3em] text-ivory/50">
          Classified
        </div>
      </div>
    );
  }
  if (type === "wave") {
    // Equalizer
    return (
      <div className="flex h-full w-full items-center justify-center gap-1.5 p-10">
        {Array.from({ length: 22 }).map((_, i) => (
          <div
            key={i}
            className="vx-eq-bar w-2 rounded-full bg-ivory/70"
            style={{
              height: `${(18 + Math.abs(Math.sin(i * 0.9)) * 60).toFixed(1)}%`,
              animationDelay: `${(i * 0.07).toFixed(2)}s`,
            }}
          />
        ))}
      </div>
    );
  }
  if (type === "hire") {
    // Roles filled, one by one
    return (
      <div className="grid h-full w-full grid-cols-5 place-items-center gap-2 p-8">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className={`flex h-9 w-9 items-center justify-center rounded-full border md:h-10 md:w-10 ${
              i < 12 ? "border-ivory/60 bg-ivory/10" : "border-ivory/15"
            }`}
          >
            <span className={`text-[10px] font-bold ${i < 12 ? "text-ivory" : "text-ivory/20"}`}>
              {i < 12 ? "✓" : "·"}
            </span>
          </div>
        ))}
      </div>
    );
  }
  // web — browser frame with an orbiting dot
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="relative h-[80%] w-[85%] overflow-hidden rounded-xl border border-ivory/25 bg-ivory/[0.03]">
        <div className="flex items-center gap-1.5 border-b border-ivory/15 px-3 py-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-ivory/30" />
          ))}
          <span className="ml-2 h-1.5 w-24 rounded bg-ivory/15" />
        </div>
        <div className="relative flex h-full items-center justify-center">
          <div className="h-14 w-14 rounded-full bg-ivory/90 shadow-[0_0_30px_rgba(251,250,247,0.35)]" />
          <div className="absolute h-24 w-24 animate-[spin_6s_linear_infinite] rounded-full border border-ivory/25">
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-ivory/80" />
          </div>
        </div>
      </div>
    </div>
  );
}
