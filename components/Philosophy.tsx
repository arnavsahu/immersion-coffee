import FadeIn from "./FadeIn";

export default function Philosophy() {
  return (
    <div className="bg-orange flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-20 px-12 py-16 lg:px-20 lg:py-20">
      <FadeIn className="flex-1">
        <blockquote
          className="font-display font-light italic text-[clamp(22px,2.8vw,38px)] leading-[1.35] text-offwhite"
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
        >
          &ldquo;Watching the barista craft my drink felt almost
          meditative — a performance in slow living.&rdquo;
        </blockquote>
      </FadeIn>
      <FadeIn delay={0.15} className="md:flex-[0_0_360px]">
        <p
          className="text-[13.5px] font-light leading-[1.85] text-offwhite/70"
          style={{ fontFamily: "Jost, system-ui, sans-serif" }}
        >
          No artificial syrup pumps. No shortcuts. Just ceremonial-grade
          matcha from Kyoto, competition-level beans from Colombia, and the
          La Marzocco precision that every cup deserves.
        </p>
      </FadeIn>
    </div>
  );
}
