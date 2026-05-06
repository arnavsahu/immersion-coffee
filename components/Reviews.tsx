"use client";

import { motion } from "framer-motion";
import { REVIEWS } from "@/lib/data";
import FadeIn from "./FadeIn";
import Eyebrow from "./Eyebrow";
import RevealText from "./RevealText";
import Marquee from "./Marquee";

function Stars() {
  return (
    <div className="flex gap-1.5 mb-7">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.05 * i, duration: 0.45, ease: "backOut" }}
          className="star-shape w-3.5 h-3.5 bg-orange inline-block"
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="relative bg-espresso px-6 py-20 md:px-12 md:py-28 lg:px-20 lg:py-32 overflow-hidden"
    >
      {/* Marquee header strip */}
      <div className="absolute top-0 left-0 right-0">
        <Marquee className="py-4 border-b border-white/[0.06]">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-5 px-7 text-[10px] font-medium tracking-[0.32em] uppercase text-sand/30"
              style={{ fontFamily: "Jost, system-ui, sans-serif" }}
            >
              What People Are Saying
              <span className="w-1 h-1 rounded-full bg-orange" />
            </span>
          ))}
        </Marquee>
      </div>

      {/* Section index */}
      <div className="hidden lg:flex items-center gap-4 mt-12 mb-14">
        <span className="section-num text-sand/45">§ 05 / Reviews</span>
        <div className="w-16 h-px bg-sand/25" />
      </div>

      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-14 mb-16 md:mb-20 mt-12 lg:mt-0">
        <div className="lg:col-span-7">
          <FadeIn>
            <Eyebrow light className="text-orange/75">
              The Verdict
            </Eyebrow>
          </FadeIn>
          <h2
            className="font-display font-light text-[clamp(40px,5vw,72px)] leading-[1.04] text-offwhite tracking-[-0.012em]"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            <span className="block">
              <RevealText text="The" className="inline" />{" "}
              <span className="word-mask">
                <motion.em
                  initial={{ y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.18, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="italic text-sand"
                  style={{ fontStyle: "italic" }}
                >
                  Experience
                </motion.em>
              </span>
            </span>
            <RevealText text="speaks for itself." delay={0.36} className="block" />
          </h2>
        </div>
        <FadeIn delay={0.25} className="lg:col-span-5 lg:pt-12">
          <div className="flex items-baseline gap-5">
            <span
              className="font-display text-[64px] font-light text-orange leading-none"
              style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
            >
              ★ 4.8
            </span>
            <div>
              <p
                className="text-[11px] font-medium tracking-[0.22em] uppercase text-sand/65 mb-1"
                style={{ fontFamily: "Jost, system-ui, sans-serif" }}
              >
                Avg. Rating
              </p>
              <p
                className="text-[12px] font-light text-sand/45"
                style={{ fontFamily: "Jost, system-ui, sans-serif" }}
              >
                Across Google &amp; Yelp · 500+ reviews
              </p>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.06]">
        {REVIEWS.map((review, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.85,
              delay: (i % 2) * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative bg-espresso p-9 md:p-12 lg:p-14 h-full overflow-hidden group"
          >
            {/* Watermark quote */}
            <span
              className="absolute -top-6 right-4 font-display text-[160px] md:text-[200px] leading-none select-none pointer-events-none transition-colors duration-500"
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                color: "rgba(207,95,38,0.07)",
              }}
              aria-hidden="true"
            >
              &ldquo;
            </span>

            <div className="relative">
              <Stars />
              <blockquote
                className="font-display font-light italic text-[clamp(18px,1.45vw,21px)] leading-[1.75] text-offwhite/85 mb-9 tracking-[-0.005em]"
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
              >
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <div className="flex items-center justify-between pt-6 border-t border-white/[0.08]">
                <span
                  className="text-[12.5px] font-medium tracking-wide text-sand"
                  style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                >
                  — {review.author}
                </span>
                <span
                  className="text-[10px] font-medium tracking-[0.22em] uppercase text-sand/35"
                  style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                >
                  {review.source}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
