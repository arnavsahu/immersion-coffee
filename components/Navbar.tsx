"use client";

import { useScrolled } from "@/hooks/useScrolled";
import { SITE } from "@/lib/data";
import Link from "next/link";

const LINKS = [
  { href: "#about",   label: "Our Story" },
  { href: "#drinks",  label: "Menu"      },
  { href: "#reviews", label: "Reviews"   },
  { href: "#visit",   label: "Visit"     },
];

export default function Navbar() {
  const scrolled = useScrolled(40);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-16 transition-all duration-400 ${
        scrolled
          ? "h-16 bg-cream/95 backdrop-blur-md shadow-[0_1px_0_rgba(26,15,8,0.08)]"
          : "h-20 bg-transparent"
      }`}
      style={{ transition: "background 0.4s, height 0.4s, box-shadow 0.4s" }}
    >
      {/* Logo */}
      <Link
        href="#hero"
        className={`font-display text-xl tracking-wide transition-colors duration-400 ${
          scrolled ? "text-espresso" : "text-offwhite"
        }`}
        style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 500 }}
      >
        {SITE.name}
      </Link>

      {/* Links */}
      <ul className="hidden md:flex gap-11 list-none">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className={`nav-link relative text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${
                scrolled
                  ? "text-brown hover:text-orange"
                  : "text-offwhite/75 hover:text-offwhite"
              }`}
              style={{ fontFamily: "Jost, system-ui, sans-serif" }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#visit"
        className="hidden md:inline-block text-[11px] font-medium tracking-[0.14em] uppercase text-offwhite bg-orange px-6 py-2.5 transition-all duration-300 hover:bg-brown hover:-translate-y-px"
        style={{ fontFamily: "Jost, system-ui, sans-serif" }}
      >
        Find Us
      </a>
    </nav>
  );
}
