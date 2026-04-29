"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.25 } },
};

export default function Hero() {
  return (
    <section id="hero" className="relative flex flex-col justify-end min-h-screen overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-center bg-cover animate-hero-zoom"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1920&q=85')" }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/20 via-espresso/40 to-espresso/85" />

      {/* Content */}
      <motion.div
        className="relative z-10 px-8 pb-20 max-w-4xl md:px-20 md:pb-24"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={fadeUp}>
          <span
            className="inline-block text-[10px] font-medium tracking-[0.28em] uppercase text-orange border border-orange/50 px-4 py-1.5 mb-7"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            La Jolla, CA &nbsp;·&nbsp; Windansea Beach
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="font-display text-[clamp(54px,8.5vw,116px)] font-light leading-[0.93] text-offwhite tracking-tight mb-8"
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
        >
          Craft Coffee<br />
          for <em className="italic" style={{ color: "#C6AF94" }}>Slow Living</em>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-[15px] font-light leading-relaxed max-w-md mb-11"
          style={{ fontFamily: "Jost, system-ui, sans-serif", color: "rgba(253,250,244,0.65)" }}
        >
          Steps from Windansea Beach, Immersion is where fourth-wave
          precision meets the unhurried rhythm of coastal California.
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
          <a
            href="#drinks"
            className="text-[11px] font-medium tracking-[0.16em] uppercase text-offwhite bg-orange px-10 py-3.5 transition-all duration-300 hover:bg-brown hover:-translate-y-0.5"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Explore the Menu
          </a>
          <a
            href="#visit"
            className="text-[11px] font-medium tracking-[0.16em] uppercase text-offwhite border border-offwhite/40 px-10 py-3.5 transition-all duration-300 hover:border-orange hover:text-orange hover:-translate-y-0.5"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Get Directions
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 right-16 z-10 hidden md:flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <div className="animate-scroll-pulse w-px h-14 bg-gradient-to-b from-transparent to-offwhite/40" />
        <span className="text-[9px] font-medium tracking-[0.22em] uppercase"
          style={{ fontFamily: "Jost, system-ui, sans-serif", color: "rgba(253,250,244,0.35)" }}>
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
