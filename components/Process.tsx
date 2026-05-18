"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We begin with immersive listening — to the architecture, the light, the life that will unfold within. No assumptions, no defaults.",
    duration: "2 – 3 weeks",
  },
  {
    number: "02",
    title: "Concept",
    description:
      "A spatial narrative emerges. Mood, material direction, and proportion are established before a single object is specified.",
    duration: "3 – 5 weeks",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Technical drawings, material boards, custom furniture specifications, and lighting plans developed in exhaustive detail.",
    duration: "6 – 10 weeks",
  },
  {
    number: "04",
    title: "Realization",
    description:
      "Installation directed by our studio. We coordinate trades, curate final placements, and ensure the built environment matches the vision precisely.",
    duration: "8 – 16 weeks",
  },
];

function Step({ step, index }: { step: (typeof steps)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.05 * index, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative py-12 md:py-14 border-t border-warm-white/8 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 group"
    >
      <div>
        <div className="flex items-baseline gap-5 mb-5">
          <span className="font-outfit text-[0.56rem] tracking-[0.36em] uppercase text-gold">
            {step.number}
          </span>
          <span className="font-outfit text-[0.56rem] tracking-[0.2em] uppercase text-warm-white/22">
            {step.duration}
          </span>
        </div>
        <h3 className="font-cormorant text-4xl md:text-5xl font-light text-warm-white mb-5 group-hover:text-gold transition-colors duration-500">
          {step.title}
        </h3>
        <p className="font-outfit text-[0.84rem] text-warm-white/48 leading-[1.9] max-w-lg">
          {step.description}
        </p>
      </div>

      <div className="hidden md:flex items-center justify-end pr-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <span className="font-cormorant text-[7rem] font-light text-warm-white/5 leading-none select-none">
          {step.number}
        </span>
      </div>
    </motion.div>
  );
}

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0.05, 0.85], ["0%", "100%"]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-32 md:py-44 px-8 md:px-16 bg-charcoal overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-20 md:mb-28">
          <div className="flex items-center gap-5 mb-6">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="h-px w-12 bg-gold origin-left"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="font-outfit text-[0.6rem] tracking-[0.38em] uppercase text-gold"
            >
              How We Work
            </motion.p>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "105%" }}
              animate={isInView ? { y: "0%" } : {}}
              transition={{ delay: 0.1, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="font-cormorant text-5xl md:text-6xl font-light text-warm-white leading-[1.05]"
            >
              The Process
            </motion.h2>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative grid grid-cols-1 md:grid-cols-[80px_1fr]">
          {/* Vertical line */}
          <div className="hidden md:block relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-warm-white/8" />
            <motion.div
              style={{ height: lineHeight }}
              className="absolute left-4 top-0 w-px bg-gold origin-top"
            />
          </div>

          <div className="space-y-0">
            {steps.map((step, i) => (
              <Step key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>

        {/* Closing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="mt-20 pt-12 border-t border-warm-white/8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <p className="font-cormorant text-2xl font-light text-warm-white/40 italic max-w-lg leading-snug">
            &ldquo;We do not finish a project until every detail confirms the
            original intention.&rdquo;
          </p>
          <a
            href="#contact"
            className="font-outfit text-[0.64rem] tracking-[0.22em] uppercase px-8 py-3.5 border border-gold/50 text-gold hover:bg-gold hover:text-charcoal transition-all duration-400 whitespace-nowrap"
          >
            Start Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
