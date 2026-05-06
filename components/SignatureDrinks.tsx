"use client";

import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import Eyebrow from "./Eyebrow";
import RevealText from "./RevealText";
import { SIGNATURE_DRINKS } from "@/lib/data";

export default function SignatureDrinks() {
  return (
    <section
      id="drinks"
      className="relative bg-cream px-6 py-20 md:px-12 md:py-28 lg:px-20 lg:py-32 overflow-hidden"
    >
      {/* Section index */}
      <div className="hidden lg:flex items-center gap-4 mb-12">
        <span className="section-num text-espresso/40">§ 03 / Signature</span>
        <div className="w-16 h-px bg-espresso/15" />
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-8">
        <div>
          <FadeIn>
            <Eyebrow>Signature Drinks</Eyebrow>
          </FadeIn>
          <h2
            className="font-display font-light text-[clamp(40px,5.4vw,76px)] leading-[1.02] text-espresso tracking-[-0.012em]"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            <RevealText text="Our Most" className="block" />
            <span className="block">
              <span className="word-mask">
                <motion.em
                  initial={{ y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.18, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="italic text-orange"
                  style={{ fontStyle: "italic" }}
                >
                  Loved&nbsp;
                </motion.em>
              </span>
              <RevealText text="Creations" delay={0.32} className="inline" />
            </span>
          </h2>
        </div>
        <FadeIn delay={0.2}>
          <a
            href="#menu"
            className="group inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.18em] uppercase text-orange self-end"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            <span className="border-b border-orange/70 pb-0.5 group-hover:border-brown group-hover:text-brown transition-colors">
              Full Menu
            </span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              ↓
            </span>
          </a>
        </FadeIn>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-3">
        {SIGNATURE_DRINKS.map((drink, i) => (
          <FadeIn key={drink.name} delay={i * 0.12}>
            <article className="drink-card group relative overflow-hidden aspect-[3/4]">
              {/* Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={drink.imageUrl}
                alt={drink.imageAlt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                loading="lazy"
              />

              {/* Always-visible numbered index */}
              <div
                className="absolute top-5 left-5 right-5 flex items-start justify-between text-offwhite z-10"
                style={{ textShadow: "0 1px 2px rgba(0,0,0,0.4)" }}
              >
                <span
                  className="font-display text-[44px] leading-none font-light"
                  style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                >
                  0{i + 1}
                </span>
                <span
                  className="text-[9px] font-medium tracking-[0.28em] uppercase bg-orange px-3 py-1.5"
                  style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                >
                  {drink.rank}
                </span>
              </div>

              {/* Always-visible name at bottom */}
              <div className="drink-overlay absolute inset-0 bg-gradient-to-t from-espresso/95 via-espresso/35 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-7 lg:p-8 z-10">
                <p
                  className="font-display text-[clamp(22px,2vw,28px)] font-normal text-offwhite mb-1.5 transition-transform duration-500 group-hover:-translate-y-0.5"
                  style={{
                    fontFamily: "Cormorant Garamond, Georgia, serif",
                    textShadow: "0 1px 4px rgba(0,0,0,0.4)",
                  }}
                >
                  {drink.name}
                </p>
                <p
                  className="drink-info text-[12px] font-light tracking-wide text-offwhite/85 leading-relaxed"
                  style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                >
                  {drink.description}
                </p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
