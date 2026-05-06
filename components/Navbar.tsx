"use client";

import { useScrolled } from "@/hooks/useScrolled";
import { SITE } from "@/lib/data";
import Link from "next/link";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = [
  { href: "#about",   label: "Our Story", num: "01" },
  { href: "#drinks",  label: "Menu",      num: "02" },
  { href: "#reviews", label: "Reviews",   num: "03" },
  { href: "#visit",   label: "Visit",     num: "04" },
];

export default function Navbar() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-10 lg:px-14 transition-[height,background,box-shadow] duration-500 ${
          scrolled || open
            ? "h-[68px] bg-cream/92 backdrop-blur-md shadow-[0_1px_0_rgba(26,15,8,0.08)]"
            : "h-20 bg-transparent"
        }`}
      >
        {/* Logo / wordmark */}
        <Link
          href="#hero"
          className={`group flex items-baseline gap-2.5 transition-colors duration-500 ${
            scrolled || open ? "text-espresso" : "text-offwhite"
          }`}
        >
          <span
            className="font-display text-[22px] tracking-wide font-medium leading-none"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            Immersion
          </span>
          <span
            className={`hidden sm:inline-block text-[9px] font-medium tracking-[0.32em] uppercase translate-y-[-2px] transition-opacity duration-500 ${
              scrolled || open ? "opacity-60" : "opacity-50"
            }`}
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Coffee · Est. 2024
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-9 lg:gap-12 list-none">
          {LINKS.map(({ href, label, num }) => (
            <li key={href}>
              <a
                href={href}
                className={`nav-link relative inline-flex items-baseline gap-1.5 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors duration-300 ${
                  scrolled
                    ? "text-brown hover:text-orange"
                    : "text-offwhite/80 hover:text-offwhite"
                }`}
                style={{ fontFamily: "Jost, system-ui, sans-serif" }}
              >
                <span
                  className={`text-[9px] tracking-[0.18em] ${
                    scrolled ? "text-orange/70" : "text-orange/80"
                  }`}
                >
                  {num}
                </span>
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#visit"
          className={`btn-editorial hidden md:inline-block text-[11px] font-medium tracking-[0.18em] uppercase px-7 py-3 transition-colors duration-300 ${
            scrolled
              ? "text-offwhite bg-orange"
              : "text-offwhite bg-orange/95"
          }`}
          style={{ fontFamily: "Jost, system-ui, sans-serif" }}
        >
          Find Us
        </a>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className={`md:hidden relative w-10 h-10 flex flex-col items-end justify-center gap-1.5 transition-colors ${
            scrolled || open ? "text-espresso" : "text-offwhite"
          }`}
        >
          <span
            className={`block h-px bg-current transition-all duration-400 ${
              open ? "w-7 rotate-45 translate-y-[3px]" : "w-7"
            }`}
          />
          <span
            className={`block h-px bg-current transition-all duration-400 ${
              open ? "w-7 -rotate-45 -translate-y-[3px]" : "w-5"
            }`}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden bg-cream"
          >
            <div className="h-full flex flex-col justify-between px-6 pt-24 pb-12">
              <ul className="list-none">
                {LINKS.map(({ href, label, num }, i) => (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-espresso/10"
                  >
                    <a
                      href={href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-7 text-espresso"
                    >
                      <span
                        className="font-display text-[42px] font-light leading-none"
                        style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                      >
                        {label}
                      </span>
                      <span
                        className="text-[10px] tracking-[0.28em] text-orange/80"
                        style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                      >
                        {num}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="space-y-5"
              >
                <a
                  href="#visit"
                  onClick={() => setOpen(false)}
                  className="btn-editorial inline-block text-[11px] font-medium tracking-[0.18em] uppercase text-offwhite bg-orange px-9 py-4"
                  style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                >
                  Find Us
                </a>
                <p
                  className="text-[11px] tracking-[0.22em] uppercase text-espresso/45"
                  style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                >
                  {SITE.locations.join(" · ")}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
