"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We begin with immersive listening — understanding your life, your aesthetic sensibilities, the way you move through space. No assumptions, no defaults.",
  },
  {
    number: "02",
    title: "Concept",
    description:
      "A spatial narrative emerges. Mood, material direction, and proportion are established before a single object is specified. The concept governs all decisions.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Technical drawings, material boards, custom furniture specifications, and lighting plans developed in exhaustive detail. Every element resolved on paper first.",
  },
  {
    number: "04",
    title: "Realization",
    description:
      "Installation directed by our studio. We are present throughout — coordinating trades, curating final placements, ensuring the built environment matches the vision precisely.",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="process" className="py-28 md:py-36 px-8 md:px-16 bg-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="mb-20">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={spring}
            className="font-outfit text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-5"
          >
            How We Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, ...spring }}
            className="font-cormorant text-5xl md:text-6xl font-light text-warm-white leading-[1.05]"
          >
            The Process
          </motion.h2>
        </div>

        {/* Steps — 2-column staggered grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, ...spring }}
              className={`relative py-12 border-t border-warm-white/10 ${
                i % 2 === 1 ? "md:mt-24" : ""
              }`}
            >
              {/* Giant background number */}
              <span
                aria-hidden
                className="absolute -top-5 -left-2 font-cormorant text-[7rem] font-light text-warm-white/5 leading-none select-none pointer-events-none"
              >
                {step.number}
              </span>

              <p className="font-outfit text-[0.6rem] tracking-[0.32em] uppercase text-gold mb-5 relative z-10">
                {step.number}
              </p>
              <h3 className="font-cormorant text-4xl md:text-[2.6rem] font-light text-warm-white leading-tight mb-5 relative z-10">
                {step.title}
              </h3>
              <p className="font-outfit text-[0.85rem] text-warm-white/55 leading-[1.9] max-w-sm relative z-10">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Closing line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ delay: 0.5, ...spring }}
          className="mt-20 border-t border-warm-white/10 pt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <p className="font-cormorant text-2xl font-light text-warm-white/60 italic max-w-lg leading-snug">
            &ldquo;We do not finish a project until every detail confirms the
            original intention.&rdquo;
          </p>
          <a
            href="#contact"
            className="font-outfit text-[0.7rem] tracking-[0.2em] uppercase px-8 py-3.5 border border-gold/60 text-gold hover:bg-gold hover:text-charcoal transition-all duration-300 whitespace-nowrap"
          >
            Start Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
