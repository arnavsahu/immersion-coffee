"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SITE } from "@/lib/data";

const NAV_LINKS = [
  { href: "#about",   label: "Our Story" },
  { href: "#drinks",  label: "Menu"      },
  { href: "#reviews", label: "Reviews"   },
  { href: "#visit",   label: "Visit"     },
  { href: SITE.instagramUrl, label: "Instagram", external: true },
];

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <footer className="relative bg-espresso pt-16 pb-8 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 pb-14 border-b border-white/[0.08]">
        <div className="md:col-span-5">
          <p
            className="text-[10px] font-semibold tracking-[0.32em] uppercase text-orange/85 mb-4"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Immersion Coffee
          </p>
          <p
            className="font-display text-[22px] font-light italic leading-[1.4] text-offwhite/85 max-w-sm mb-7"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            Craft coffee for slow living, steps from Windansea Beach.
          </p>
          <div className="flex flex-col gap-1.5">
            <p
              className="text-[12px] font-light text-sand/55"
              style={{ fontFamily: "Jost, system-ui, sans-serif" }}
            >
              {SITE.address}
            </p>
            <p
              className="text-[11px] tracking-[0.22em] uppercase text-sand/40"
              style={{ fontFamily: "Jost, system-ui, sans-serif" }}
            >
              {SITE.locations.join(" · ")}
            </p>
          </div>
        </div>

        <div className="md:col-span-3">
          <p
            className="text-[10px] font-semibold tracking-[0.32em] uppercase text-orange/70 mb-5"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Navigate
          </p>
          <ul className="flex flex-col gap-3 list-none">
            {NAV_LINKS.map(({ href, label, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group inline-flex items-center gap-2 text-[13px] font-light text-sand/70 transition-colors hover:text-orange"
                  style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                >
                  <span className="w-3 h-px bg-sand/30 group-hover:bg-orange transition-colors" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p
            className="text-[10px] font-semibold tracking-[0.32em] uppercase text-orange/70 mb-5"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Hours
          </p>
          <div className="space-y-2.5">
            {SITE.hours.map((h) => (
              <div
                key={h.days}
                className="flex items-baseline justify-between text-[13px] font-light"
                style={{ fontFamily: "Jost, system-ui, sans-serif" }}
              >
                <span className="text-sand/60">{h.days}</span>
                <span className="text-sand/40">{h.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Massive wordmark */}
      <div ref={ref} className="py-12 md:py-16 border-b border-white/[0.06] overflow-hidden">
        <motion.h2
          initial={{ y: 60, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : { y: 60, opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-light text-offwhite/95 leading-[0.85] text-center tracking-[-0.025em]"
          style={{
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontSize: "clamp(72px,16vw,260px)",
          }}
        >
          Immersion<span className="italic text-orange/95">.</span>
        </motion.h2>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-7">
        <p
          className="text-[11px] tracking-wide text-sand/30"
          style={{ fontFamily: "Jost, system-ui, sans-serif" }}
        >
          © {new Date().getFullYear()} Immersion Coffee · All Rights Reserved
        </p>
        <p
          className="text-[11px] tracking-[0.18em] uppercase text-sand/30"
          style={{ fontFamily: "Jost, system-ui, sans-serif" }}
        >
          Designed with intention.
        </p>
      </div>
    </footer>
  );
}
