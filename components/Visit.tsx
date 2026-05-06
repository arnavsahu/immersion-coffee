"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SITE } from "@/lib/data";
import FadeIn from "./FadeIn";
import Eyebrow from "./Eyebrow";
import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";

function isOpenNow(): boolean {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  if (day === 1 || day === 2) return false;
  return hour >= 8 && hour < 17;
}

function OpenIndicator() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(isOpenNow());
    const interval = setInterval(() => setOpen(isOpenNow()), 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className="inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.28em] uppercase"
      style={{ fontFamily: "Jost, system-ui, sans-serif" }}
    >
      <span className="relative flex h-2 w-2">
        {open && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange opacity-75" />
        )}
        <span
          className={`relative inline-flex rounded-full h-2 w-2 ${
            open ? "bg-orange" : "bg-espresso/35"
          }`}
        />
      </span>
      <span className={open ? "text-orange" : "text-espresso/45"}>
        {open ? "Open Now" : "Closed"}
      </span>
    </span>
  );
}

function InfoGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-9">
      <p
        className="text-[9px] font-semibold tracking-[0.32em] uppercase text-orange mb-3"
        style={{ fontFamily: "Jost, system-ui, sans-serif" }}
      >
        {label}
      </p>
      <div
        className="text-[15px] font-light leading-[1.75] text-brown"
        style={{ fontFamily: "Jost, system-ui, sans-serif" }}
      >
        {children}
      </div>
    </div>
  );
}

export default function Visit() {
  return (
    <section id="visit" className="relative grid grid-cols-1 md:grid-cols-12 min-h-[78vh]">
      {/* Info */}
      <div className="md:col-span-6 lg:col-span-5 bg-cream flex flex-col justify-center px-6 py-20 md:px-12 md:py-24 lg:px-20 lg:py-28 relative">
        {/* Section index */}
        <div className="hidden lg:flex items-center gap-4 absolute top-10 left-20">
          <span className="section-num text-espresso/45">§ 06 / Visit</span>
          <div className="w-16 h-px bg-espresso/15" />
        </div>

        <FadeIn>
          <div className="flex items-center justify-between mb-6">
            <Eyebrow className="!mb-0">Find Us</Eyebrow>
            <OpenIndicator />
          </div>
        </FadeIn>

        <h2
          className="font-display font-light text-[clamp(38px,4.5vw,60px)] leading-[1.04] text-espresso mb-12 tracking-[-0.012em]"
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
        >
          <span className="block">
            <RevealText text="Come" className="inline" />{" "}
            <span className="word-mask">
              <motion.em
                initial={{ y: "110%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.18, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="italic text-orange"
                style={{ fontStyle: "italic" }}
              >
                Slow Down
              </motion.em>
            </span>
          </span>
          <RevealText text="with us." delay={0.36} className="block" />
        </h2>

        <FadeIn delay={0.2}>
          <InfoGroup label="Location">
            {SITE.address}
            <br />
            <span className="text-[12px] text-espresso/40">{SITE.neighborhood}</span>
          </InfoGroup>
        </FadeIn>

        <FadeIn delay={0.3}>
          <InfoGroup label="Hours">
            {SITE.hours.map((h) => (
              <div key={h.days} className="flex items-baseline gap-3">
                <span
                  className={
                    h.days === "Monday & Tuesday"
                      ? "text-[12px] text-espresso/40"
                      : ""
                  }
                >
                  {h.days}
                </span>
                <span className="dotted-leader hidden sm:block" />
                <span
                  className={
                    h.days === "Monday & Tuesday"
                      ? "text-[12px] text-espresso/40"
                      : "text-orange/85"
                  }
                >
                  {h.time}
                </span>
              </div>
            ))}
          </InfoGroup>
        </FadeIn>

        <FadeIn delay={0.4}>
          <InfoGroup label="Connect">
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-orange transition-colors hover:text-brown"
            >
              {SITE.instagram}
            </a>{" "}
            on Instagram
          </InfoGroup>
        </FadeIn>

        <FadeIn delay={0.5}>
          <MagneticButton
            href={SITE.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-editorial inline-block text-[11px] font-medium tracking-[0.2em] uppercase text-offwhite bg-orange px-9 py-4 mt-2"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Get Directions →
          </MagneticButton>
        </FadeIn>
      </div>

      {/* Map */}
      <div className="md:col-span-6 lg:col-span-7 relative min-h-[68vw] md:min-h-0 overflow-hidden">
        <iframe
          src={SITE.mapsEmbed}
          className="absolute inset-0 w-full h-full border-0"
          style={{ filter: "saturate(0.7) sepia(0.18) contrast(1.04)" }}
          allowFullScreen
          loading="lazy"
          title="Immersion Coffee location map"
        />

        {/* Floating address card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-8 left-8 right-8 md:bottom-10 md:left-10 md:right-auto md:max-w-[340px] bg-cream/95 backdrop-blur-md p-7 shadow-2xl"
        >
          <p
            className="text-[9px] font-semibold tracking-[0.32em] uppercase text-orange mb-3"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Immersion Coffee
          </p>
          <p
            className="font-display text-[20px] text-espresso leading-snug mb-4"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            6905 La Jolla Blvd<br />
            La Jolla, CA 92037
          </p>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[10px] tracking-[0.22em] uppercase text-orange border-b border-orange/60 pb-0.5 hover:text-brown hover:border-brown transition-colors"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Open in Maps →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
