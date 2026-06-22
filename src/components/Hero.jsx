import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, Youtube, Facebook, ArrowDown } from "lucide-react";
import profileImg from "../assets/saroj-profile.jpg";
import { PROFILE } from "../data/content";
import { TikTokIcon } from "./icons/TikTokIcon";

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((i) => (i + 1) % PROFILE.titles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const socials = [
    { icon: Instagram, url: PROFILE.social.instagram.url, label: "Instagram" },
    { icon: TikTokIcon, url: PROFILE.social.tiktok.url, label: "TikTok" },
    { icon: Youtube, url: PROFILE.social.youtube1.url, label: "YouTube" },
    { icon: Facebook, url: PROFILE.social.facebook.url, label: "Facebook" },
  ];

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-end overflow-hidden"
    >
      {/* Full-bleed photo */}
      <div className="absolute inset-0">
        <img
          src={profileImg}
          alt="Saroj Acharya"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/60 to-void/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-void/80 via-transparent to-void/40" />
        <div className="absolute inset-0 bg-vignette" />
      </div>

      {/* Vertical chapter label */}
      <div className="hidden lg:flex absolute top-32 right-10 items-center gap-3 z-10">
        <span className="vertical-label text-[11px] uppercase tracking-[0.3em] text-smoke/70">
          Showreel &mdash; 2026
        </span>
        <span className="h-16 w-px bg-charcoal-border" />
      </div>

      <div className="relative z-10 w-full px-6 sm:px-10 pb-16 sm:pb-20 pt-40">
        <div className="max-w-[1600px] mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[12px] sm:text-[13px] uppercase tracking-[0.3em] text-wine-light mb-5"
          >
            Portfolio &amp; Personal Brand
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-medium text-[clamp(3rem,9vw,7.5rem)] leading-[0.92] tracking-tight text-ivory"
          >
            Saroj
            <br />
            <span className="italic text-stroke">Acharya</span>
          </motion.h1>

          <div className="mt-7 h-8 sm:h-9 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={titleIndex}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-lg sm:text-2xl text-ivory/90 font-light tracking-wide"
              >
                {PROFILE.titles[titleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base sm:text-lg text-smoke leading-relaxed"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group relative overflow-hidden bg-ivory text-void text-[12px] uppercase tracking-[0.2em] px-7 py-4 transition-colors duration-300"
            >
              <span className="relative z-10 group-hover:text-ivory transition-colors duration-300">
                Explore My Work
              </span>
              <span className="absolute inset-0 bg-wine-light translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </a>
            <a
              href="#contact"
              className="border border-ivory/30 text-ivory text-[12px] uppercase tracking-[0.2em] px-7 py-4 hover:border-ivory hover:bg-ivory/5 transition-all duration-300"
            >
              Collaborate
            </a>
            <a
              href="#contact"
              className="text-ivory/70 text-[12px] uppercase tracking-[0.2em] px-2 py-4 hover:text-wine-light transition-colors duration-300"
            >
              Contact &rarr;
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-12 flex items-center gap-4"
          >
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-ivory/15 text-ivory/70 hover:text-void hover:bg-ivory hover:border-ivory transition-all duration-300"
              >
                <s.icon size={16} strokeWidth={1.5} />
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="hidden sm:flex absolute bottom-8 right-10 z-10 flex-col items-center gap-2 text-ivory/50 hover:text-wine-light transition-colors"
        aria-label="Scroll to work section"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
