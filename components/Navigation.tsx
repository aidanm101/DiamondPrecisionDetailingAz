"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

const links = [
  { label: "Work", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Studio", href: "#philosophy" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 px-8 md:px-14 py-6 flex items-center justify-between transition-all duration-700",
          scrolled
            ? "bg-[#f7f4ef]/90 backdrop-blur-xl border-b border-[#cec4b5]/35"
            : ""
        )}
      >
        <a
          href="#"
          className="font-cormorant text-[1.3rem] font-medium tracking-[0.3em] text-charcoal uppercase"
        >
          Mercer
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.06, duration: 0.7, ease: "easeOut" }}
              className="font-outfit text-[0.66rem] tracking-[0.26em] uppercase text-stone hover:text-charcoal transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-400" />
            </motion.a>
          ))}
        </div>

        <motion.a
          href="#contact"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="hidden md:inline-flex items-center font-outfit text-[0.64rem] tracking-[0.22em] uppercase px-6 py-2.5 border border-charcoal/60 text-charcoal hover:bg-charcoal hover:text-warm-white hover:border-charcoal transition-all duration-400"
        >
          Book Consultation
        </motion.a>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5 group"
          aria-label="Toggle menu"
        >
          <span
            className={clsx(
              "block w-6 h-px bg-charcoal transition-all duration-400 origin-center",
              mobileOpen ? "rotate-45 translate-y-[0.4rem]" : ""
            )}
          />
          <span
            className={clsx(
              "block w-4 h-px bg-charcoal transition-all duration-300",
              mobileOpen ? "opacity-0 w-0" : ""
            )}
          />
          <span
            className={clsx(
              "block w-6 h-px bg-charcoal transition-all duration-400 origin-center",
              mobileOpen ? "-rotate-45 -translate-y-[0.4rem]" : ""
            )}
          />
        </button>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="fixed inset-x-0 top-0 z-40 bg-[#f7f4ef]/98 backdrop-blur-lg border-b border-sand/40 px-8 pt-28 pb-10"
          >
            <nav className="flex flex-col gap-5">
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => setMobileOpen(false)}
                  className="font-cormorant text-3xl font-light text-charcoal border-b border-sand/50 pb-5"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 font-outfit text-[0.66rem] tracking-[0.24em] uppercase px-6 py-3.5 bg-charcoal text-warm-white text-center"
              >
                Book Consultation
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
