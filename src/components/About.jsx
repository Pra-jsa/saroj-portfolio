import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { EXPERTISE } from "../data/content";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-36 bg-charcoal/30">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="grid lg:grid-cols-[0.85fr,1.15fr] gap-14 lg:gap-20">
          <Reveal>
            <p className="text-[12px] uppercase tracking-[0.3em] text-wine-light mb-5">
              About
            </p>
            <h2 className="font-display font-medium text-4xl sm:text-5xl leading-[1.02] tracking-tight">
              Storyteller <span className="italic">first.</span>
              <br />
              Strategist <span className="italic">always.</span>
            </h2>
            <p className="mt-7 text-base sm:text-lg text-smoke leading-relaxed max-w-md">
              Saroj Acharya is a content creator, videographer, photographer,
              and digital marketing specialist focused on helping brands
              connect with audiences through authentic storytelling, visual
              content, and strategic promotion.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-3">
            {EXPERTISE.map((item, i) => (
              <Reveal key={item.title} delay={(i % 4) * 0.06}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="group relative overflow-hidden border border-charcoal-border bg-charcoal/40 px-6 py-7 hover:border-wine-light/40 transition-colors duration-300"
                >
                  <span className="font-display italic text-2xl text-wine-light/50 group-hover:text-wine-light transition-colors duration-300">
                    {item.number}
                  </span>
                  <p className="mt-3 text-base sm:text-lg text-ivory leading-snug">
                    {item.title}
                  </p>
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-wine-light group-hover:w-full transition-all duration-500" />
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
