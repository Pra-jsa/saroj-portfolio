import { Quote } from "lucide-react";
import Reveal from "./Reveal";
import { WHY_BRANDS, TESTIMONIALS } from "../data/content";

export default function Feedback() {
  return (
    <section id="feedback" className="relative py-24 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        {/* Why brands work with me */}
        <Reveal className="max-w-2xl mb-12">
          <p className="text-[12px] uppercase tracking-[0.3em] text-wine-light mb-5">
            Why Brands Work With Me
          </p>
          <h2 className="font-display font-medium text-4xl sm:text-5xl leading-[1.02] tracking-tight">
            Built on <span className="italic">trust and craft.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mb-20 sm:mb-28">
          <div className="flex flex-wrap gap-x-3 gap-y-3">
            {WHY_BRANDS.map((point) => (
              <span
                key={point}
                className="text-sm sm:text-base text-ivory/85 border border-charcoal-border px-5 py-3 hover:border-wine-light/50 hover:text-wine-light transition-colors duration-300"
              >
                {point}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Testimonials */}
        <Reveal className="max-w-2xl mb-14">
          <p className="text-[12px] uppercase tracking-[0.3em] text-wine-light mb-5">
            Client Feedback
          </p>
          <h2 className="font-display font-medium text-4xl sm:text-5xl leading-[1.02] tracking-tight">
            What partners <span className="italic">are saying.</span>
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-px bg-charcoal-border">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1} className="bg-void">
              <div className="h-full p-7 sm:p-8 flex flex-col">
                <Quote
                  size={26}
                  strokeWidth={1.5}
                  className="text-wine-light/50 mb-6"
                />
                <p className="text-ivory/90 leading-relaxed flex-1 text-[15px] sm:text-base">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-7 pt-5 border-t border-charcoal-border">
                  <p className="font-display italic text-lg text-ivory">
                    {t.name}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-wine-light mt-1">
                    {t.company}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
