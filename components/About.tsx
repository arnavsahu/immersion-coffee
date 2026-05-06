"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import FadeIn from "./FadeIn";
import Eyebrow from "./Eyebrow";
import RevealText from "./RevealText";
import CountUp from "./CountUp";

const PILLARS = [
  { value: 4, suffix: "th", label: "Wave Coffee" },
  { value: 100, suffix: "%", label: "Kyoto Matcha" },
  { value: 4.8, decimals: 1, prefix: "★ ", label: "Google Rating" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scaleImg = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05]);

  return (
    <section id="about" className="relative bg-cream">
      {/* Section index marker */}
      <div className="hidden lg:flex items-center gap-4 absolute top-10 left-14 z-10">
        <span className="section-num text-espresso/40">§ 01 / Our Story</span>
        <div className="w-16 h-px bg-espresso/15" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[92vh]">
        {/* Image panel */}
        <div ref={ref} className="md:col-span-5 lg:col-span-6 relative overflow-hidden min-h-[68vw] md:min-h-0">
          <motion.div className="absolute -inset-y-12 inset-x-0" style={{ y: yImg, scale: scaleImg }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1200&q=85"
              alt="Immersion Coffee warm interior — wood counter, warm lighting"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>

          {/* Caption tag */}
          <FadeIn delay={0.2}>
            <div className="absolute bottom-8 left-8 lg:bottom-12 lg:left-12 flex items-center gap-3">
              <span
                className="bg-orange text-offwhite text-[9px] font-semibold tracking-[0.28em] uppercase px-4 py-2"
                style={{ fontFamily: "Jost, system-ui, sans-serif" }}
              >
                Est. 2024
              </span>
              <span
                className="text-[10px] tracking-[0.26em] uppercase text-offwhite/85"
                style={{ fontFamily: "Jost, system-ui, sans-serif", textShadow: "0 1px 2px rgba(0,0,0,0.4)" }}
              >
                La Jolla Blvd
              </span>
            </div>
          </FadeIn>

          {/* Vertical caption */}
          <div className="hidden md:flex absolute top-10 right-6 z-10">
            <span className="vertical-text text-offwhite/55" style={{ textShadow: "0 1px 2px rgba(0,0,0,0.4)" }}>
              Photo · Inside the Counter
            </span>
          </div>
        </div>

        {/* Text panel */}
        <div className="md:col-span-7 lg:col-span-6 bg-espresso flex flex-col justify-center px-6 py-20 md:px-12 md:py-24 lg:px-20 lg:py-28">
          <FadeIn>
            <Eyebrow className="text-sand/55 !mb-8">Chapter One · Origins</Eyebrow>
          </FadeIn>

          <h2
            className="font-display text-[clamp(36px,4.4vw,62px)] font-light leading-[1.04] text-offwhite tracking-[-0.012em] mb-12"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            <RevealText text="Born from passion," className="block" />
            <span className="block">
              <RevealText
                text="built on"
                delay={0.18}
                className="inline"
              />{" "}
              <span className="word-mask">
                <motion.em
                  initial={{ y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.32, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="italic text-sand"
                  style={{ fontStyle: "italic" }}
                >
                  friendship.
                </motion.em>
              </span>
            </span>
          </h2>

          <FadeIn delay={0.2}>
            <p
              className="drop-cap text-[15px] font-light leading-[1.95] text-offwhite/65 mb-7"
              style={{ fontFamily: "Jost, system-ui, sans-serif" }}
            >
              Immersion began as a dream between two childhood friends from
              Turkey — Ugur Iyigun and Birtan Cetinoz — who shared an obsession
              with the craft of coffee. What started as a mobile electric truck
              quickly captured the hearts of San Diego locals.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p
              className="text-[14.5px] font-light leading-[1.95] text-offwhite/55"
              style={{ fontFamily: "Jost, system-ui, sans-serif" }}
            >
              Our La Jolla location, inspired by the minimalist elegance of
              Northern European and East Asian aesthetics, is designed to slow
              you down. Warm wood accents, a marble counter, vinyl on the
              turntable — every detail is intentional.
            </p>
          </FadeIn>

          {/* Founders signature line */}
          <FadeIn delay={0.4}>
            <div className="flex items-center gap-4 mt-9 mb-12">
              <div className="w-10 h-px bg-orange" />
              <span
                className="font-display italic text-[18px] text-sand/85"
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
              >
                Ugur &amp; Birtan
              </span>
              <span
                className="text-[10px] tracking-[0.28em] uppercase text-sand/40"
                style={{ fontFamily: "Jost, system-ui, sans-serif" }}
              >
                Founders
              </span>
            </div>
          </FadeIn>

          {/* Pillars */}
          <FadeIn delay={0.5}>
            <div className="grid grid-cols-3 pt-12 border-t border-white/[0.08]">
              {PILLARS.map((p, i) => (
                <div
                  key={p.label}
                  className={`${i < 2 ? "border-r border-white/[0.07] pr-5" : ""} ${i > 0 ? "pl-5" : ""}`}
                >
                  <div
                    className="font-display font-light text-orange leading-none mb-2 text-[clamp(36px,3.4vw,52px)]"
                    style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                  >
                    <CountUp
                      to={p.value}
                      decimals={p.decimals ?? 0}
                      prefix={p.prefix ?? ""}
                      suffix={p.suffix ?? ""}
                    />
                  </div>
                  <div
                    className="text-[10px] font-normal tracking-[0.22em] uppercase text-sand/45"
                    style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                  >
                    {p.label}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
