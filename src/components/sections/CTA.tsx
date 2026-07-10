"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import MagneticButton from "@/components/MagneticButton";
import { SITE } from "@/lib/site";

export default function CTA() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".vx-cta-char",
        { yPercent: 120, rotate: 6 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.7,
          stagger: 0.03,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        }
      );
      gsap.fromTo(
        ".vx-cta-fade",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 55%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const headline = "YOUR PROJECT COULD BE NEXT.";

  return (
    <section ref={root} id="cta" className="relative overflow-hidden py-28 text-center md:py-40">
      {/* Rising glow on the horizon (gradient, blur-free) */}
      <div
        className="pointer-events-none absolute -bottom-[36rem] left-1/2 h-[44rem] w-[44rem] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(251,250,247,0.07) 0%, rgba(251,250,247,0.02) 55%, transparent 75%)",
        }}
      />

      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <p className="vx-cta-fade mb-4 text-[11px] font-semibold uppercase tracking-[0.4em] text-grey">
          Now boarding
        </p>
        <h2
          className="font-display text-4xl font-black uppercase leading-[1.02] md:text-7xl"
          aria-label={headline}
        >
          {headline.split(" ").map((word, wi) => (
            <span key={wi} className="mr-[0.28em] inline-block whitespace-nowrap">
              {word.split("").map((ch, ci) => (
                <span key={ci} className="inline-block overflow-hidden align-bottom">
                  <span className="vx-cta-char inline-block will-change-transform">{ch}</span>
                </span>
              ))}
            </span>
          ))}
        </h2>
        <p className="vx-cta-fade mx-auto mt-6 max-w-md text-sm leading-relaxed text-grey md:text-base">
          Book a 30-minute growth call — no slides, just the plan.
          Coffee&rsquo;s on us. Gravity&rsquo;s optional.
        </p>

        <div className="vx-cta-fade mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            onClick={() => window.open(`${SITE.mainSite}#contact`, "_blank")}
            data-cursor="Launch"
            className="rounded-full bg-ivory px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-carbon"
          >
            Start a project →
          </MagneticButton>
          <a
            href={`mailto:${SITE.email}`}
            data-cursor="Email"
            className="rounded-full border border-ivory/30 px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-ivory transition-colors hover:border-ivory"
          >
            {SITE.email}
          </a>
        </div>
      </div>
    </section>
  );
}
