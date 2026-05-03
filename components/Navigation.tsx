"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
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
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 px-8 md:px-14 py-5 flex items-center justify-between transition-all duration-500",
          scrolled
            ? "bg-warm-white/92 backdrop-blur-lg border-b border-sand/50 shadow-[0_1px_0_0_rgba(206,196,181,0.3)]"
            : ""
        )}
      >
        <a
          href="#"
          className="font-cormorant text-[1.35rem] font-medium tracking-[0.22em] text-charcoal uppercase"
        >
          Mercer
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-outfit text-[0.7rem] tracking-[0.22em] uppercase text-stone hover:text-charcoal transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center font-outfit text-[0.7rem] tracking-[0.18em] uppercase px-6 py-2.5 border border-charcoal text-charcoal hover:bg-charcoal hover:text-warm-white transition-all duration-300"
        >
          Book Consultation
        </a>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-charcoal"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={mobileOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className={clsx(
          "fixed inset-x-0 top-[68px] z-40 bg-warm-white/97 backdrop-blur-md border-b border-sand/50 px-8 pb-8",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <nav className="flex flex-col gap-6 pt-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-cormorant text-2xl text-charcoal"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 font-outfit text-xs tracking-widest uppercase px-6 py-3 bg-charcoal text-warm-white text-center"
          >
            Book Consultation
          </a>
        </nav>
      </motion.div>
    </>
  );
}
