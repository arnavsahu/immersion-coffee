"use client";

import { useState } from "react";
import { MENU, type MenuCategory } from "@/lib/data";
import FadeIn from "./FadeIn";
import Eyebrow from "./Eyebrow";

function MenuItem({ name, description, badge }: { name: string; description: string; badge?: string }) {
  return (
    <div className="py-6 border-b border-sand/30 flex items-start justify-between gap-6">
      <div>
        <div className="flex items-center flex-wrap gap-2.5 mb-1">
          <span
            className="font-display text-[19px] font-normal text-espresso"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            {name}
          </span>
          {badge && (
            <span
              className="text-[8px] font-semibold tracking-[0.14em] uppercase text-orange bg-orange/10 px-2 py-1 rounded-sm"
              style={{ fontFamily: "Jost, system-ui, sans-serif" }}
            >
              {badge}
            </span>
          )}
        </div>
        <p
          className="text-[12.5px] font-light text-espresso/45 leading-relaxed"
          style={{ fontFamily: "Jost, system-ui, sans-serif" }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Menu() {
  const [activeId, setActiveId] = useState<string>(MENU[0].id);
  const active = MENU.find((c) => c.id === activeId) as MenuCategory;

  // Split items into two columns
  const mid = Math.ceil(active.items.length / 2);
  const left  = active.items.slice(0, mid);
  const right = active.items.slice(mid);

  return (
    <section id="menu" className="bg-sand-lt px-12 py-24 lg:px-20 lg:py-32">
      <div className="mb-16">
        <FadeIn>
          <Eyebrow>The Menu</Eyebrow>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2
            className="font-display font-light text-[clamp(36px,4.8vw,64px)] leading-[1.06] text-espresso"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            Every Cup,<br />
            an <em className="italic text-orange">Intention</em>
          </h2>
        </FadeIn>
      </div>

      {/* Tabs */}
      <FadeIn>
        <div
          className="flex border-b border-sand/50 mb-14 overflow-x-auto"
          role="tablist"
        >
          {MENU.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={cat.id === activeId}
              onClick={() => setActiveId(cat.id)}
              className={`relative text-[11px] font-medium tracking-[0.16em] uppercase px-8 py-4 first:pl-0 whitespace-nowrap transition-colors duration-300 ${
                cat.id === activeId
                  ? "text-espresso"
                  : "text-sand hover:text-brown"
              }`}
              style={{ fontFamily: "Jost, system-ui, sans-serif" }}
            >
              {cat.label}
              {cat.id === activeId && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-orange" />
              )}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* Two-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0" role="tabpanel">
        <div className="md:pr-14">
          {left.map((item) => (
            <MenuItem key={item.name} {...item} />
          ))}
        </div>
        <div className="md:pl-14 md:border-l border-sand/30">
          {right.map((item) => (
            <MenuItem key={item.name} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
