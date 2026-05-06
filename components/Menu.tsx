"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MENU, type MenuCategory } from "@/lib/data";
import FadeIn from "./FadeIn";
import Eyebrow from "./Eyebrow";
import RevealText from "./RevealText";

function MenuItem({
  index,
  name,
  description,
  badge,
}: {
  index: number;
  name: string;
  description: string;
  badge?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.04 * index, ease: [0.22, 1, 0.36, 1] }}
      className="group py-6 md:py-7 border-b border-espresso/12"
    >
      <div className="flex items-baseline gap-3 mb-1.5">
        <span
          className="text-[10px] font-medium tracking-[0.22em] text-espresso/35 tabular-nums w-7 shrink-0"
          style={{ fontFamily: "Jost, system-ui, sans-serif" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className="font-display text-[clamp(20px,1.7vw,24px)] font-normal text-espresso transition-colors duration-300 group-hover:text-orange"
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
        >
          {name}
        </span>
        <span className="dotted-leader hidden sm:block" />
        {badge && (
          <span
            className="text-[8px] font-semibold tracking-[0.2em] uppercase text-orange bg-orange/10 px-2 py-1"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            {badge}
          </span>
        )}
      </div>
      <p
        className="ml-10 text-[12.5px] font-light text-espresso/55 leading-relaxed max-w-md"
        style={{ fontFamily: "Jost, system-ui, sans-serif" }}
      >
        {description}
      </p>
    </motion.div>
  );
}

export default function Menu() {
  const [activeId, setActiveId] = useState<string>(MENU[0].id);
  const active = MENU.find((c) => c.id === activeId) as MenuCategory;

  const mid = Math.ceil(active.items.length / 2);
  const left = active.items.slice(0, mid);
  const right = active.items.slice(mid);

  return (
    <section
      id="menu"
      className="relative bg-sand-lt px-6 py-20 md:px-12 md:py-28 lg:px-20 lg:py-32 overflow-hidden"
    >
      {/* Section index */}
      <div className="hidden lg:flex items-center gap-4 mb-12">
        <span className="section-num text-espresso/45">§ 04 / The Menu</span>
        <div className="w-16 h-px bg-espresso/15" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-14 mb-12 md:mb-16">
        <div className="lg:col-span-7">
          <FadeIn>
            <Eyebrow>The Menu</Eyebrow>
          </FadeIn>
          <h2
            className="font-display font-light text-[clamp(40px,5.4vw,76px)] leading-[1.02] text-espresso tracking-[-0.012em]"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            <RevealText text="Every Cup," className="block" />
            <span className="block">
              <RevealText text="an" delay={0.18} className="inline" />{" "}
              <span className="word-mask">
                <motion.em
                  initial={{ y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.32, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="italic text-orange"
                  style={{ fontStyle: "italic" }}
                >
                  Intention
                </motion.em>
              </span>
            </span>
          </h2>
        </div>

        <FadeIn delay={0.25} className="lg:col-span-5 lg:pt-12">
          <p
            className="text-[14px] font-light leading-[1.85] text-espresso/65 max-w-md"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            A measured menu — small, seasonal, and built around the same
            conviction: real ingredients, full extraction, no shortcuts.
          </p>
        </FadeIn>
      </div>

      {/* Tabs */}
      <FadeIn>
        <div
          className="flex border-b border-espresso/15 mb-12 md:mb-16 overflow-x-auto"
          role="tablist"
        >
          {MENU.map((cat, i) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={cat.id === activeId}
              onClick={() => setActiveId(cat.id)}
              className={`relative inline-flex items-baseline gap-2 text-[11px] font-medium tracking-[0.2em] uppercase px-6 md:px-9 py-5 first:pl-0 whitespace-nowrap transition-colors duration-300 ${
                cat.id === activeId
                  ? "text-espresso"
                  : "text-espresso/40 hover:text-espresso/80"
              }`}
              style={{ fontFamily: "Jost, system-ui, sans-serif" }}
            >
              <span className="text-[9px] text-orange/80">0{i + 1}</span>
              {cat.label}
              {cat.id === activeId && (
                <motion.span
                  layoutId="menu-tab-underline"
                  className="absolute -bottom-px left-0 right-0 h-[2px] bg-orange"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* Two-column grid w/ animated category swap */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeId}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2"
          role="tabpanel"
        >
          <div className="md:pr-14">
            {left.map((item, i) => (
              <MenuItem key={item.name} index={i} {...item} />
            ))}
          </div>
          <div className="md:pl-14 md:border-l border-espresso/12">
            {right.map((item, i) => (
              <MenuItem key={item.name} index={mid + i} {...item} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
