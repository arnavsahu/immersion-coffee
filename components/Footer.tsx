import { SITE } from "@/lib/data";

const NAV_LINKS = [
  { href: "#about",   label: "Our Story" },
  { href: "#drinks",  label: "Menu"      },
  { href: "#reviews", label: "Reviews"   },
  { href: "#visit",   label: "Visit"     },
  { href: SITE.instagramUrl, label: "Instagram", external: true },
];

export default function Footer() {
  return (
    <footer className="bg-espresso px-12 pt-14 pb-10 lg:px-20">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-8 pb-11 border-b border-white/[0.07] mb-9">
        <div>
          <p
            className="font-display text-[26px] font-normal text-offwhite tracking-wide mb-2"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            {SITE.name}
          </p>
          <p
            className="text-[12px] font-light tracking-wide text-sand/35"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            {SITE.locations.join(" · ")}
          </p>
        </div>

        <nav>
          <ul className="flex flex-wrap gap-5 sm:gap-9 list-none">
            {NAV_LINKS.map(({ href, label, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="text-[11px] font-normal tracking-[0.14em] uppercase text-sand/42 transition-colors duration-300 hover:text-orange"
                  style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
        <p
          className="text-[11px] text-sand/25 tracking-wide"
          style={{ fontFamily: "Jost, system-ui, sans-serif" }}
        >
          © {new Date().getFullYear()} Immersion Coffee · {SITE.address}
        </p>
        <p
          className="text-[11px] text-sand/25 tracking-wide"
          style={{ fontFamily: "Jost, system-ui, sans-serif" }}
        >
          Designed with intention.
        </p>
      </div>
    </footer>
  );
}
