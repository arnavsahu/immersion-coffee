import { TICKER_ITEMS } from "@/lib/data";
import Marquee from "./Marquee";

const ROW_A = TICKER_ITEMS;
const ROW_B = [...TICKER_ITEMS].reverse();

function Row({
  items,
  reverse = false,
  italic = false,
}: {
  items: readonly string[];
  reverse?: boolean;
  italic?: boolean;
}) {
  return (
    <Marquee reverse={reverse} className="py-1.5">
      {items.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className="inline-flex items-center gap-7 px-7"
        >
          <span
            className={`font-display text-[clamp(28px,3.6vw,52px)] leading-none whitespace-nowrap ${
              italic
                ? "italic text-offwhite font-light"
                : "text-offwhite/55 font-light"
            }`}
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            {item}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-orange flex-shrink-0" />
        </span>
      ))}
    </Marquee>
  );
}

export default function Ticker() {
  return (
    <div className="bg-espresso border-y border-white/[0.06] py-6 md:py-9 overflow-hidden relative">
      <div className="space-y-1">
        <Row items={ROW_A} />
        <Row items={ROW_B} reverse italic />
      </div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-espresso to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-espresso to-transparent" />
    </div>
  );
}
