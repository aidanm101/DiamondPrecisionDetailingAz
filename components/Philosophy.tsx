"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const spring = { type: "spring" as const, stiffness: 80, damping: 22 };

const stats = [
  { number: "15", label: "Years" },
  { number: "150+", label: "Projects" },
  { number: "12", label: "Awards" },
  { number: "98%", label: "Satisfaction" },
];

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineScale = useTransform(scrollYProgress, [0.1, 0.5], [0, 1]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="py-32 md:py-44 px-8 md:px-16 bg-warm-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label + line */}
        <div className="flex items-center gap-6 mb-20" ref={headRef}>
          <motion.div
            style={{ scaleX: lineScale, transformOrigin: "left" }}
            className="h-px w-16 bg-gold"
          />
          <motion.p
            initial={{ opacity: 0, x: -12 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1, ...spring }}
            className="font-outfit text-[0.6rem] tracking-[0.38em] uppercase text-gold"
          >
            Our Philosophy
          </motion.p>
        </div>

        {/* Main statement */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 items-start">
          <div className="md:col-span-7">
            {[
              "Design is the art of",
              "intelligent restraint.",
            ].map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.h2
                  initial={{ y: "105%" }}
                  animate={isInView ? { y: "0%" } : {}}
                  transition={{ delay: 0.15 + i * 0.1, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-cormorant text-5xl md:text-6xl lg:text-7xl font-light leading-[1.08] text-charcoal ${
                    i === 1 ? "italic" : ""
                  }`}
                >
                  {line}
                </motion.h2>
              </div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, ...spring }}
              className="mt-10 space-y-5 max-w-md"
            >
              <p className="font-outfit text-[0.88rem] text-stone leading-[1.9]">
                We believe the finest spaces emerge from deep listening — to the
                architecture, the light, the life that will unfold within. Our
                process begins with understanding, not dictating.
              </p>
              <p className="font-outfit text-[0.88rem] text-stone leading-[1.9]">
                Every material selected, every proportion considered, every
                detail resolved before fabrication begins.
              </p>
            </motion.div>

            <motion.a
              href="#contact"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.55, ...spring }}
              className="inline-flex items-center gap-3 mt-12 font-outfit text-[0.7rem] tracking-[0.2em] uppercase text-charcoal border-b border-charcoal/40 pb-1 hover:border-gold hover:text-gold transition-all duration-300 group"
            >
              Begin a Conversation
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </motion.a>
          </div>

          {/* Stats */}
          <div className="md:col-span-5 md:pt-8">
            <div className="grid grid-cols-2 gap-px bg-sand/40">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.2 + i * 0.07, ...spring }}
                  className="bg-warm-white p-10 md:p-12"
                >
                  <p className="font-cormorant text-[3.4rem] font-light leading-none text-charcoal">
                    {stat.number}
                  </p>
                  <p className="font-outfit text-[0.58rem] tracking-[0.3em] uppercase text-stone/70 mt-3">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Award strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.52, ...spring }}
              className="mt-px bg-cream px-8 py-6 flex items-center justify-between"
            >
              <div>
                <p className="font-outfit text-[0.82rem] font-medium text-charcoal">
                  AD100 Recognition
                </p>
                <p className="font-outfit text-[0.68rem] text-stone mt-0.5">
                  Architectural Digest — 2024
                </p>
              </div>
              <div className="w-8 h-8 rounded-full border border-gold/50 flex items-center justify-center">
                <span className="text-gold text-xs">✦</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
