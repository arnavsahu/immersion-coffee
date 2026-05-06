"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import FadeIn from "./FadeIn";

export default function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative bg-orange overflow-hidden">
      {/* Faint giant quotation mark */}
      <span
        className="absolute -top-10 -left-6 md:-top-20 md:left-4 font-display text-[260px] md:text-[420px] leading-none text-offwhite/8 select-none pointer-events-none"
        style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: "rgba(253,250,244,0.10)" }}
        aria-hidden="true"
      >
        &ldquo;
      </span>

      <div
        ref={ref}
        className="relative grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 px-6 py-20 md:px-12 md:py-28 lg:px-20 lg:py-32"
      >
        {/* Eyebrow rail */}
        <div className="md:col-span-2 flex md:flex-col gap-3 md:gap-2">
          <span
            className="text-[10px] font-medium tracking-[0.32em] uppercase text-offwhite/55"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            § 02
          </span>
          <span
            className="text-[10px] font-medium tracking-[0.32em] uppercase text-offwhite/55"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Philosophy
          </span>
        </div>

        {/* Quote */}
        <div className="md:col-span-7">
          <blockquote
            className="font-display font-light italic text-[clamp(26px,3.6vw,52px)] leading-[1.22] text-offwhite tracking-[-0.005em]"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            &ldquo;Watching the barista craft my drink felt almost{" "}
            <span
              className={`draw-underline not-italic font-display ${inView ? "is-active" : ""}`}
              style={{
                fontStyle: "italic",
                backgroundImage: "linear-gradient(#FDFAF4, #FDFAF4)",
              }}
            >
              meditative
            </span>{" "}
            — a performance in slow living.&rdquo;
          </blockquote>

          <FadeIn delay={0.4}>
            <div className="flex items-center gap-4 mt-9">
              <div className="w-10 h-px bg-offwhite/55" />
              <span
                className="text-[10px] font-medium tracking-[0.28em] uppercase text-offwhite/65"
                style={{ fontFamily: "Jost, system-ui, sans-serif" }}
              >
                Angela L. · Google Review
              </span>
            </div>
          </FadeIn>
        </div>

        {/* Side note */}
        <div className="md:col-span-3 flex items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.45, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="text-[13.5px] font-light leading-[1.85] text-offwhite/80 border-l border-offwhite/30 pl-5"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            No artificial syrup pumps. No shortcuts. Just ceremonial-grade
            matcha from Kyoto, competition-level beans from Colombia, and the
            La Marzocco precision that every cup deserves.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
