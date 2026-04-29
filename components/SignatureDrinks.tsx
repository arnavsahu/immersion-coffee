import FadeIn from "./FadeIn";
import Eyebrow from "./Eyebrow";
import { SIGNATURE_DRINKS } from "@/lib/data";

export default function SignatureDrinks() {
  return (
    <section id="drinks" className="bg-cream px-12 py-24 lg:px-20 lg:py-32">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
        <div>
          <FadeIn>
            <Eyebrow>Signature Drinks</Eyebrow>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2
              className="font-display font-light text-[clamp(36px,5vw,66px)] leading-[1.06] text-espresso"
              style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
            >
              Our Most{" "}
              <em className="italic text-orange">Loved</em>
              <br />
              Creations
            </h2>
          </FadeIn>
        </div>
        <FadeIn delay={0.15}>
          <a
            href="#menu"
            className="text-[11px] font-medium tracking-[0.14em] uppercase text-orange border-b border-orange pb-0.5 transition-colors duration-300 hover:text-brown hover:border-brown self-end"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Full Menu ↓
          </a>
        </FadeIn>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-0.5">
        {SIGNATURE_DRINKS.map((drink, i) => (
          <FadeIn key={drink.name} delay={i * 0.1}>
            <div className="drink-card group relative overflow-hidden aspect-[2/3]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={drink.imageUrl}
                alt={drink.imageAlt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.09]"
                loading="lazy"
              />

              {/* Badge */}
              <span
                className="absolute top-4 left-4 bg-orange text-offwhite text-[9px] font-semibold tracking-[0.14em] uppercase px-3 py-1.5"
                style={{ fontFamily: "Jost, system-ui, sans-serif" }}
              >
                {drink.rank}
              </span>

              {/* Dark overlay on hover */}
              <div className="drink-overlay absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-transparent" />

              {/* Drink info on hover */}
              <div className="drink-info absolute bottom-0 left-0 right-0 p-8">
                <p
                  className="font-display text-[22px] font-normal text-offwhite mb-1.5"
                  style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                >
                  {drink.name}
                </p>
                <p
                  className="text-[12px] font-light tracking-wide text-offwhite/65 leading-relaxed"
                  style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                >
                  {drink.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
