"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award } from "lucide-react";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

const stats = [
  { number: "15", label: "Years of Expertise" },
  { number: "150+", label: "Projects Realized" },
  { number: "12", label: "Design Awards" },
  { number: "98%", label: "Client Satisfaction" },
];

export default function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="philosophy" ref={ref} className="py-28 md:py-36 px-8 md:px-16 bg-warm-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28 items-start">

        {/* ── Left: editorial copy ── */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={spring}
            className="font-outfit text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-8"
          >
            Our Philosophy
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, ...spring }}
            className="font-cormorant text-5xl md:text-6xl font-light leading-[1.08] text-charcoal mb-10"
          >
            Design is the art of{" "}
            <em className="italic">intelligent</em>{" "}
            restraint.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.16, ...spring }}
            className="space-y-5"
          >
            <p className="font-outfit text-[0.9rem] text-stone leading-[1.9]">
              We believe the finest spaces emerge from deep listening — to the
              architecture, the light, the life that will unfold within. Our
              process begins with understanding, not dictating.
            </p>
            <p className="font-outfit text-[0.9rem] text-stone leading-[1.9]">
              Every material selected, every proportion considered, every detail
              resolved before fabrication begins. This is the discipline that
              produces rooms of genuine, enduring beauty.
            </p>
          </motion.div>

          <motion.a
            href="#contact"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, ...spring }}
            className="inline-flex items-center gap-3 mt-12 font-outfit text-[0.72rem] tracking-[0.18em] uppercase text-charcoal border-b border-charcoal pb-1 hover:border-gold hover:text-gold transition-colors duration-300 group"
          >
            Begin a Conversation
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </motion.a>
        </div>

        {/* ── Right: stats + badge ── */}
        <div className="pt-0 md:pt-14">
          <div className="grid grid-cols-2 gap-px bg-sand/50">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.06 * i, ...spring }}
                className="bg-warm-white p-9 md:p-11"
              >
                <p className="font-cormorant text-[3.2rem] font-light leading-none text-charcoal">
                  {stat.number}
                </p>
                <p className="font-outfit text-[0.62rem] tracking-[0.26em] uppercase text-stone mt-3">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.38, ...spring }}
            className="mt-5 bg-cream px-7 py-6 flex items-center gap-5"
          >
            <div className="flex-shrink-0 w-11 h-11 bg-gold/15 rounded-full flex items-center justify-center">
              <Award size={18} className="text-gold" />
            </div>
            <div>
              <p className="font-outfit text-sm font-medium text-charcoal">
                AD100 Recognition List 2024
              </p>
              <p className="font-outfit text-[0.72rem] text-stone mt-0.5">
                Architectural Digest — Top Interior Designers
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
