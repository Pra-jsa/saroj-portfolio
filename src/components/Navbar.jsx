import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass py-4" : "py-7"
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 flex items-center justify-between">
        <a href="#top" className="group">
          <span className="font-display italic text-xl sm:text-2xl tracking-wide text-ivory group-hover:text-wine-light transition-colors duration-300">
            Saroj Acharya
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] uppercase tracking-[0.18em] text-smoke hover:text-ivory transition-colors duration-300 relative group"
            >
              <span className="text-wine-light/60 mr-1.5">0{i + 1}</span>
              {link.label}
              <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-wine-light transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 border border-wine-light/40 text-ivory text-[12px] uppercase tracking-[0.18em] px-6 py-3 hover:bg-wine-light hover:border-wine-light hover:text-void transition-all duration-300"
        >
          Collaborate
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-ivory p-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mx-6 mt-2 overflow-hidden glass"
          >
            <nav className="flex flex-col p-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-[0.18em] text-ivory py-3 border-b border-charcoal-border last:border-0"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-3 text-center bg-wine-light text-void text-xs uppercase tracking-[0.18em] py-3.5"
              >
                Collaborate
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
