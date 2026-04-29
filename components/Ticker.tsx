import { TICKER_ITEMS } from "@/lib/data";

export default function Ticker() {
  // Duplicate so the seamless loop works
  const all = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="overflow-hidden bg-espresso py-3.5 border-t border-white/5">
      <div className="animate-ticker flex whitespace-nowrap w-max">
        {all.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-5 px-9 text-[10px] font-normal tracking-[0.22em] uppercase text-sand/40"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            {item}
            <span className="w-1 h-1 rounded-full bg-orange flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}
