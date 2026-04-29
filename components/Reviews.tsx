import { REVIEWS } from "@/lib/data";
import FadeIn from "./FadeIn";
import Eyebrow from "./Eyebrow";

function Stars() {
  return (
    <div className="flex gap-1 mb-6">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="star-shape w-3 h-3 bg-orange inline-block" />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-espresso px-12 py-24 lg:px-20 lg:py-32">
      {/* Header */}
      <div className="text-center mb-20">
        <FadeIn>
          <Eyebrow light className="text-orange/65">
            What People Are Saying
          </Eyebrow>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2
            className="font-display font-light text-[clamp(34px,4.5vw,60px)] leading-[1.1] text-offwhite"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            The <em className="italic text-sand">Experience</em>
            <br />
            Speaks for Itself
          </h2>
        </FadeIn>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0.5">
        {REVIEWS.map((review, i) => (
          <FadeIn key={i} delay={(i % 2) * 0.1}>
            <div className="review-card bg-white/[0.025] border border-white/[0.06] p-12 lg:p-14 h-full">
              <Stars />
              <blockquote
                className="font-display font-light italic text-xl leading-[1.75] text-offwhite/80 mb-8"
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
              >
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <div className="flex items-center justify-between">
                <span
                  className="text-[13px] font-medium tracking-wide text-sand"
                  style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                >
                  {review.author}
                </span>
                <span
                  className="text-[10px] font-normal tracking-[0.16em] uppercase text-sand/30"
                  style={{ fontFamily: "Jost, system-ui, sans-serif" }}
                >
                  {review.source}
                </span>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
