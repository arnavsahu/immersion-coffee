import { SITE } from "@/lib/data";
import FadeIn from "./FadeIn";
import Eyebrow from "./Eyebrow";

function InfoGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-9">
      <p
        className="text-[9px] font-semibold tracking-[0.26em] uppercase text-orange mb-2.5"
        style={{ fontFamily: "Jost, system-ui, sans-serif" }}
      >
        {label}
      </p>
      <div
        className="text-[15px] font-light leading-[1.75] text-brown"
        style={{ fontFamily: "Jost, system-ui, sans-serif" }}
      >
        {children}
      </div>
    </div>
  );
}

export default function Visit() {
  return (
    <section id="visit" className="grid grid-cols-1 md:grid-cols-2 min-h-[65vh]">
      {/* Info */}
      <div className="bg-cream flex flex-col justify-center px-12 py-20 lg:px-20 lg:py-24">
        <FadeIn>
          <Eyebrow>Find Us</Eyebrow>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2
            className="font-display font-light text-[clamp(34px,3.8vw,56px)] leading-[1.1] text-espresso mb-14"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            Come <em className="italic text-orange">Slow Down</em>
            <br />
            With Us
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <InfoGroup label="Location">
            {SITE.address}
            <br />
            <span className="text-[12px] text-espresso/40">{SITE.neighborhood}</span>
          </InfoGroup>
        </FadeIn>

        <FadeIn delay={0.3}>
          <InfoGroup label="Hours">
            {SITE.hours.map((h) => (
              <div key={h.days}>
                {h.days === "Monday & Tuesday" ? (
                  <span className="text-[12px] text-espresso/40">
                    {h.days}: {h.time}
                  </span>
                ) : (
                  <>
                    {h.days}
                    <br />
                    {h.time}
                  </>
                )}
              </div>
            ))}
          </InfoGroup>
        </FadeIn>

        <FadeIn delay={0.4}>
          <InfoGroup label="Connect">
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-orange hover:underline"
            >
              {SITE.instagram}
            </a>{" "}
            on Instagram
          </InfoGroup>
        </FadeIn>

        <FadeIn delay={0.45}>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block text-[11px] font-medium tracking-[0.14em] uppercase text-offwhite bg-orange px-10 py-3.5 mt-2 transition-all duration-300 hover:bg-brown hover:-translate-y-0.5"
            style={{ fontFamily: "Jost, system-ui, sans-serif" }}
          >
            Get Directions
          </a>
        </FadeIn>
      </div>

      {/* Map */}
      <div className="relative min-h-[50vw] md:min-h-0">
        <iframe
          src={SITE.mapsEmbed}
          className="absolute inset-0 w-full h-full border-0"
          style={{ filter: "saturate(0.8) sepia(0.1)" }}
          allowFullScreen
          loading="lazy"
          title="Immersion Coffee location map"
        />
      </div>
    </section>
  );
}
