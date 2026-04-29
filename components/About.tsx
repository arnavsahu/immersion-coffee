import FadeIn from "./FadeIn";
import Eyebrow from "./Eyebrow";

const PILLARS = [
  { num: "4th",    label: "Wave Coffee" },
  { num: "Kyoto",  label: "Grade Matcha", small: true },
  { num: "★4.8",   label: "Google Rating" },
];

export default function About() {
  return (
    <section id="about" className="grid grid-cols-1 md:grid-cols-2 min-h-[85vh]">
      {/* Image panel */}
      <div className="group relative overflow-hidden min-h-[50vw] md:min-h-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900&q=85"
          alt="Immersion Coffee warm interior — wood counter, warm lighting"
          className="img-zoom absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute bottom-9 left-9">
          <span
            className="bg-orange text-offwhite text-[9px] font-semibold tracking-[0.22em] uppercase px-4 py-2"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Est. 2024 · La Jolla Blvd
          </span>
        </div>
      </div>

      {/* Text panel */}
      <div className="bg-espresso flex flex-col justify-center px-12 py-20 lg:px-20 lg:py-24">
        <FadeIn>
          <Eyebrow className="text-sand/45">Our Story</Eyebrow>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2
            className="font-display text-[clamp(32px,3.6vw,52px)] font-light leading-[1.1] text-offwhite mb-8"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            Born from <em className="italic text-sand">passion</em>,<br />
            built on friendship.
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p
            className="text-[14.5px] font-light leading-[1.9] text-offwhite/55 mb-5"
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
            className="text-[14.5px] font-light leading-[1.9] text-offwhite/55"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Our La Jolla location, inspired by the minimalist elegance of
            Northern European and East Asian aesthetics, is designed to slow
            you down. Warm wood accents, a marble counter, vinyl on the
            turntable — every detail is intentional.
          </p>
        </FadeIn>

        {/* Pillars */}
        <FadeIn delay={0.4}>
          <div className="grid grid-cols-3 mt-14 pt-12 border-t border-white/[0.07]">
            {PILLARS.map((p, i) => (
              <div
                key={p.label}
                className={`${i < 2 ? "border-r border-white/[0.07] pr-6" : ""} ${i > 0 ? "pl-6" : ""}`}
              >
                <div
                  className={`font-display font-light text-orange leading-none mb-1.5 ${
                    p.small ? "text-3xl pt-1.5" : "text-5xl"
                  }`}
                  style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                >
                  {p.num}
                </div>
                <div
                  className="text-[10px] font-normal tracking-[0.18em] uppercase text-sand/40"
                  style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                >
                  {p.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
