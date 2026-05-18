"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";

const spring = { type: "spring" as const, stiffness: 80, damping: 22 };

const testimonials = [
  {
    quote:
      "Mercer Studio transformed the way we inhabit our home. The restraint they brought — knowing what not to do — is what separates them from every other firm we considered.",
    name: "Alexandra C.",
    role: "Pacific Heights Residence",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85",
  },
  {
    quote:
      "Every material selection was accompanied by a rationale we understood and agreed with. The result is a space that feels like it has always existed — inevitable, rather than designed.",
    name: "James & Nora W.",
    role: "Marin County Villa",
    year: "2023",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=85",
  },
  {
    quote:
      "Our boutique hotel achieved a soul the moment Mercer's installation was complete. Guests comment on the atmosphere daily. We cannot separate the experience from the environment they created.",
    name: "The Langford Group",
    role: "Hayes Valley Boutique Hotel",
    year: "2024",
    image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1600&q=85",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (d: number) => {
    setDir(d);
    setIdx((p) => (p + d + testimonials.length) % testimonials.length);
  };

  const current = testimonials[idx];

  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden flex flex-col">
      {/* Background image */}
      <AnimatePresence mode="sync">
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1.02 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={current.image}
            alt={current.name}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-charcoal/72" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div
        ref={ref}
        className="relative z-10 flex flex-col justify-between h-full px-8 md:px-16 py-16 md:py-24 max-w-7xl mx-auto w-full"
      >
        {/* Section label */}
        <div className="flex items-center gap-5">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-px w-12 bg-gold origin-left"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, ...spring }}
            className="font-outfit text-[0.6rem] tracking-[0.38em] uppercase text-gold"
          >
            Client Voices
          </motion.p>
        </div>

        {/* Quote area */}
        <div className="flex-1 flex flex-col justify-center mt-10">
          {/* Large decorative quote mark */}
          <span
            aria-hidden
            className="font-cormorant text-[9rem] md:text-[12rem] font-light text-warm-white/8 leading-none select-none -mb-8 md:-mb-12"
          >
            &ldquo;
          </span>

          <AnimatePresence mode="wait" custom={dir}>
            <motion.blockquote
              key={idx}
              custom={dir}
              initial={{ opacity: 0, x: dir * 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-cormorant text-3xl md:text-4xl lg:text-5xl font-light text-warm-white leading-[1.25] max-w-4xl"
            >
              {current.quote}
            </motion.blockquote>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.footer
              key={idx + "-footer"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-10 flex items-center gap-6"
            >
              <div className="w-10 h-px bg-gold flex-shrink-0" />
              <div>
                <p className="font-outfit text-[0.84rem] font-medium text-warm-white">
                  {current.name}
                </p>
                <p className="font-outfit text-[0.7rem] text-warm-white/45 mt-0.5">
                  {current.role} &mdash; {current.year}
                </p>
              </div>
            </motion.footer>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-10">
          <div className="font-cormorant text-5xl font-light text-warm-white/20 select-none">
            {String(idx + 1).padStart(2, "0")}
            <span className="text-2xl text-warm-white/12">
              /{String(testimonials.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => go(-1)}
              className="w-12 h-12 rounded-full border border-warm-white/20 flex items-center justify-center text-warm-white/55 hover:border-warm-white/50 hover:text-warm-white transition-all duration-300"
              aria-label="Previous"
            >
              ←
            </button>
            <button
              onClick={() => go(1)}
              className="w-12 h-12 rounded-full bg-warm-white/12 border border-warm-white/20 flex items-center justify-center text-warm-white hover:bg-gold hover:border-gold transition-all duration-400"
              aria-label="Next"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
