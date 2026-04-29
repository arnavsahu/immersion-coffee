import { SITE } from "@/lib/data";
import FadeIn from "./FadeIn";

function InstagramIcon() {
  return (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function InstagramCTA() {
  return (
    <div className="bg-brown flex flex-col md:flex-row items-start md:items-center justify-between gap-12 px-12 py-20 lg:px-20 lg:py-24">
      <FadeIn className="flex-1">
        <h2
          className="font-display font-light text-[clamp(30px,3.4vw,50px)] leading-[1.15] text-offwhite mb-3"
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
        >
          Follow the <em className="italic text-sand">craft</em>
          <br />
          on Instagram
        </h2>
        <p
          className="text-[14px] font-light leading-relaxed text-sand/55"
          style={{ fontFamily: "Jost, system-ui, sans-serif" }}
        >
          Behind-the-scenes brews, seasonal specials, and the La Jolla
          life — all in one feed.
        </p>
      </FadeIn>

      <FadeIn delay={0.15}>
        <a
          href={SITE.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3.5 text-offwhite text-[14px] tracking-wide bg-white/[0.07] border border-white/[0.12] px-9 py-5 transition-all duration-300 hover:bg-orange hover:border-orange hover:-translate-y-0.5"
          style={{ fontFamily: "Jost, system-ui, sans-serif" }}
        >
          <InstagramIcon />
          {SITE.instagram}
        </a>
      </FadeIn>
    </div>
  );
}
