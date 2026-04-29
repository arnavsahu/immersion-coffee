import { FEATURES, type Feature } from "@/lib/data";
import FadeIn from "./FadeIn";

function FeatureIcon({ icon }: { icon: Feature["icon"] }) {
  const cls = "w-10 h-10 text-orange";
  switch (icon) {
    case "wave":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="20" cy="20" r="17" />
          <path d="M13 25c0-6 3.1-10 7-10s7 4 7 10" strokeLinecap="round" />
          <line x1="20" y1="15" x2="20" y2="11" strokeLinecap="round" />
        </svg>
      );
    case "leaf":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M20 8C12 8 8 14 8 20c0 8 12 14 12 14s12-6 12-14c0-6-4-12-12-12z" />
          <line x1="20" y1="20" x2="20" y2="34" strokeLinecap="round" />
        </svg>
      );
    case "music":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="20" cy="20" r="17" />
          <circle cx="20" cy="20" r="5" />
          <circle cx="20" cy="20" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "pin":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M20 8C15 8 10 12 10 18c0 8 10 16 10 16s10-8 10-16c0-6-5-10-10-10z" />
          <circle cx="20" cy="18" r="3.5" />
        </svg>
      );
  }
}

export default function Features() {
  return (
    <div className="bg-cream border-y border-sand/30 grid grid-cols-2 lg:grid-cols-4">
      {FEATURES.map((f, i) => (
        <FadeIn key={f.title} delay={i * 0.1}>
          <div
            className={`px-10 py-14 text-center ${
              i < FEATURES.length - 1 ? "border-r border-sand/30" : ""
            }`}
          >
            <div className="flex justify-center mb-5">
              <FeatureIcon icon={f.icon} />
            </div>
            <h3
              className="font-display text-xl font-normal text-espresso mb-2"
              style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
            >
              {f.title}
            </h3>
            <p
              className="text-[13px] font-light leading-relaxed text-espresso/50"
              style={{ fontFamily: "Jost, system-ui, sans-serif" }}
            >
              {f.body}
            </p>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
