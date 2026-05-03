"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

const testimonials = [
  {
    quote:
      "Mercer Studio transformed the way we inhabit our home. The restraint they brought — knowing what not to do — is what separates them from every other firm we considered.",
    name: "Alexandra C.",
    role: "Pacific Heights Residence",
    year: "2024",
  },
  {
    quote:
      "Every single material selection was accompanied by a rationale we understood and agreed with. The result is a space that feels like it has always existed — inevitable, rather than designed.",
    name: "James & Nora W.",
    role: "Marin County Villa",
    year: "2023",
  },
  {
    quote:
      "Our boutique hotel achieved a soul the moment Mercer's installation was complete. Guests comment on the atmosphere daily. We cannot separate the experience from the environment they created.",
    name: "The Langford Group",
    role: "Hayes Valley Boutique Hotel",
    year: "2024",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  const current = testimonials[index];

  return (
    <section className="py-28 md:py-36 px-8 md:px-16 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={spring}
            className="font-outfit text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-16"
          >
            Client Voices
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-16 items-end">
          {/* Quote */}
          <div className="relative min-h-[240px]">
            {/* Large decorative quote mark */}
            <span
              aria-hidden
              className="absolute -top-8 -left-4 font-cormorant text-[9rem] font-light text-sand/60 leading-none select-none pointer-events-none"
            >
              &ldquo;
            </span>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -30 }}
                transition={spring}
                className="relative z-10 pt-8"
              >
                <blockquote className="font-cormorant text-3xl md:text-[2.4rem] font-light text-charcoal leading-[1.3] max-w-3xl">
                  {current.quote}
                </blockquote>

                <footer className="mt-10 flex items-center gap-6">
                  <div className="w-8 h-px bg-gold" />
                  <div>
                    <p className="font-outfit text-sm font-medium text-charcoal">
                      {current.name}
                    </p>
                    <p className="font-outfit text-[0.72rem] text-stone mt-0.5">
                      {current.role} &mdash; {current.year}
                    </p>
                  </div>
                </footer>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-end gap-6">
            <div className="font-cormorant text-5xl font-light text-sand/70">
              {String(index + 1).padStart(2, "0")}
              <span className="text-2xl text-sand/40">
                /{String(testimonials.length).padStart(2, "0")}
              </span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => go(-1)}
                className="w-11 h-11 rounded-full border border-stone/30 flex items-center justify-center text-stone hover:border-charcoal hover:text-charcoal transition-all duration-200"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => go(1)}
                className="w-11 h-11 rounded-full bg-charcoal flex items-center justify-center text-warm-white hover:bg-gold transition-all duration-200"
                aria-label="Next testimonial"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
