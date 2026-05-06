"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FEATURES, type Feature } from "@/lib/data";

function FeatureIcon({ icon, draw }: { icon: Feature["icon"]; draw: boolean }) {
  const cls = "w-12 h-12 text-orange";
  const path = (d: string, key?: string) => (
    <motion.path
      key={key}
      d={d}
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={draw ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
    />
  );
  const circle = (cx: number, cy: number, r: number, key?: string) => (
    <motion.circle
      key={key}
      cx={cx}
      cy={cy}
      r={r}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={draw ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
    />
  );

  switch (icon) {
    case "wave":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
          {circle(20, 20, 17, "c")}
          {path("M13 25c0-6 3.1-10 7-10s7 4 7 10", "p1")}
          {path("M20 15v-4", "p2")}
        </svg>
      );
    case "leaf":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
          {path("M20 8C12 8 8 14 8 20c0 8 12 14 12 14s12-6 12-14c0-6-4-12-12-12z", "p1")}
          {path("M20 20v14", "p2")}
        </svg>
      );
    case "music":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
          {circle(20, 20, 17, "c1")}
          {circle(20, 20, 5, "c2")}
          <motion.circle
            cx={20}
            cy={20}
            r={1.5}
            fill="currentColor"
            stroke="none"
            initial={{ scale: 0 }}
            animate={draw ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          />
        </svg>
      );
    case "pin":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
          {path("M20 8C15 8 10 12 10 18c0 8 10 16 10 16s10-8 10-16c0-6-5-10-10-10z", "p1")}
          {circle(20, 18, 3.5, "c1")}
        </svg>
      );
  }
}

function FeatureCard({ f, i }: { f: Feature; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.85, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative px-7 py-12 md:px-9 md:py-16 bg-cream h-full transition-colors duration-500 hover:bg-sand-lt"
    >
      <div className="flex items-baseline gap-3 mb-7">
        <span
          className="font-display text-[28px] font-light text-espresso/35 leading-none"
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
        >
          0{i + 1}
        </span>
        <div className="flex-1 h-px bg-espresso/15" />
      </div>

      <div className="mb-6">
        <FeatureIcon icon={f.icon} draw={inView} />
      </div>

      <h3
        className="font-display text-[clamp(22px,1.8vw,26px)] font-normal text-espresso mb-3 tracking-[-0.005em]"
        style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
      >
        {f.title}
      </h3>
      <p
        className="text-[13px] font-light leading-[1.8] text-espresso/55"
        style={{ fontFamily: "Jost, system-ui, sans-serif" }}
      >
        {f.body}
      </p>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section className="bg-cream border-y border-espresso/10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-espresso/10">
        {FEATURES.map((f, i) => (
          <FeatureCard key={f.title} f={f} i={i} />
        ))}
      </div>
    </section>
  );
}
