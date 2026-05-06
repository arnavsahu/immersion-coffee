"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (d: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex flex-col justify-end min-h-screen overflow-hidden"
    >
      {/* Background w/ parallax */}
      <motion.div className="absolute inset-0 -top-10 -bottom-10" style={{ y: yBg, scale }}>
        <div
          className="absolute inset-0 bg-center bg-cover animate-hero-zoom"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1920&q=85')",
          }}
        />
      </motion.div>

      {/* Vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/15 via-espresso/45 to-espresso/90" />

      {/* Top edition meta */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute top-24 md:top-28 inset-x-0 z-10 flex items-center justify-between px-6 md:px-10 lg:px-14"
      >
        <span
          className="hidden md:block text-[10px] font-medium tracking-[0.34em] uppercase text-offwhite/55"
          style={{ fontFamily: "Jost, system-ui, sans-serif" }}
        >
          Volume I &nbsp;/&nbsp; Issue 04
        </span>
        <span
          className="text-[10px] font-medium tracking-[0.34em] uppercase text-offwhite/55"
          style={{ fontFamily: "Jost, system-ui, sans-serif" }}
        >
          La Jolla · 32.83°N
        </span>
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 px-6 pb-24 max-w-5xl md:px-10 lg:px-14 md:pb-28"
        style={{ y: yContent, opacity }}
      >
        <motion.div initial="hidden" animate="show" custom={0} variants={fadeUp}>
          <span
            className="inline-flex items-center gap-3 text-[10px] font-medium tracking-[0.3em] uppercase text-orange border border-orange/45 px-4 py-1.5 mb-9"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange" />
            La Jolla, CA &nbsp;·&nbsp; Windansea Beach
          </span>
        </motion.div>

        <h1
          className="font-display text-[clamp(48px,9vw,134px)] font-light leading-[0.92] text-offwhite tracking-[-0.018em] mb-9"
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
        >
          <RevealText
            as="span"
            text="Craft Coffee"
            delay={0.15}
            stagger={0.08}
            className="block"
          />
          <span className="block">
            <span className="word-mask">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.42, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                for&nbsp;
              </motion.span>
            </span>
            <span className="word-mask">
              <motion.em
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.52, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="italic"
                style={{ color: "#C6AF94", fontStyle: "italic" }}
              >
                Slow Living
              </motion.em>
            </span>
          </span>
        </h1>

        <motion.p
          variants={fadeUp}
          custom={0.85}
          initial="hidden"
          animate="show"
          className="text-[15px] font-light leading-[1.85] max-w-md mb-12"
          style={{
            fontFamily: "Jost, system-ui, sans-serif",
            color: "rgba(253,250,244,0.7)",
          }}
        >
          Steps from Windansea Beach, Immersion is where fourth-wave precision
          meets the unhurried rhythm of coastal California.
        </motion.p>

        <motion.div
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate="show"
          className="flex flex-wrap gap-4"
        >
          <MagneticButton
            href="#drinks"
            className="btn-editorial inline-block text-[11px] font-medium tracking-[0.2em] uppercase text-offwhite bg-orange px-9 py-4"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Explore the Menu
          </MagneticButton>
          <MagneticButton
            href="#visit"
            strength={0.25}
            className="btn-ghost inline-block text-[11px] font-medium tracking-[0.2em] uppercase text-offwhite border border-offwhite/35 px-9 py-4"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Get Directions
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Side vertical label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-6"
      >
        <span className="vertical-text text-offwhite/40">
          Fourth Wave · Since 2024
        </span>
        <div className="w-px h-24 bg-offwhite/25" />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 right-6 md:right-10 lg:right-14 z-10 hidden md:flex flex-col items-center gap-3"
      >
        <span
          className="text-[9px] font-medium tracking-[0.32em] uppercase"
          style={{
            fontFamily: "Jost, system-ui, sans-serif",
            color: "rgba(253,250,244,0.5)",
          }}
        >
          Scroll
        </span>
        <div className="animate-scroll-pulse w-px h-14 bg-gradient-to-b from-offwhite/55 to-transparent" />
      </motion.div>
    </section>
  );
}
