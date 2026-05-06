"use client";

import { motion } from "framer-motion";
import { SITE } from "@/lib/data";
import FadeIn from "./FadeIn";
import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";

const TEASER_IMAGES = [
  "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
  "https://images.unsplash.com/photo-1545518514-ce8448f542b3?w=400&q=80",
  "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
  "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=400&q=80",
];

function InstagramIcon() {
  return (
    <svg
      className="w-[18px] h-[18px]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function InstagramCTA() {
  return (
    <section className="relative bg-brown overflow-hidden">
      {/* Section index */}
      <div className="hidden lg:flex items-center gap-4 absolute top-10 left-20 z-10">
        <span className="section-num text-sand/55">§ 07 / Follow</span>
        <div className="w-16 h-px bg-sand/30" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 px-6 py-20 md:px-12 md:py-24 lg:px-20 lg:py-28 items-center">
        <div className="md:col-span-7">
          <h2
            className="font-display font-light text-[clamp(36px,4.4vw,60px)] leading-[1.05] text-offwhite mb-5 tracking-[-0.012em]"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            <span className="block">
              <RevealText text="Follow the" className="inline" />{" "}
              <span className="word-mask">
                <motion.em
                  initial={{ y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.22, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="italic text-sand"
                  style={{ fontStyle: "italic" }}
                >
                  craft
                </motion.em>
              </span>
            </span>
            <RevealText text="on Instagram." delay={0.4} className="block" />
          </h2>
          <FadeIn delay={0.4}>
            <p
              className="text-[14px] font-light leading-[1.85] text-sand/65 max-w-md mb-9"
              style={{ fontFamily: "Jost, system-ui, sans-serif" }}
            >
              Behind-the-scenes brews, seasonal specials, and the La Jolla
              life — all in one feed.
            </p>
          </FadeIn>
          <FadeIn delay={0.5}>
            <MagneticButton
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost inline-flex items-center gap-3.5 text-offwhite text-[13px] tracking-[0.18em] uppercase border border-white/25 px-8 py-4"
              style={{ fontFamily: "Jost, system-ui, sans-serif" }}
            >
              <InstagramIcon />
              {SITE.instagram}
            </MagneticButton>
          </FadeIn>
        </div>

        {/* Image grid teaser */}
        <div className="md:col-span-5 grid grid-cols-2 gap-2.5">
          {TEASER_IMAGES.map((src, i) => (
            <motion.a
              key={src}
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative overflow-hidden aspect-square group ${
                i % 2 === 0 ? "translate-y-0" : "translate-y-6"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-brown/0 group-hover:bg-brown/45 transition-colors duration-500 flex items-center justify-center">
                <span className="text-offwhite opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <InstagramIcon />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
