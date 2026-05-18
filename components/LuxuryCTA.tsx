"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const ease = [0.22, 1, 0.36, 1] as const;

export default function LuxuryCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={sectionRef}
      className="relative py-44 md:py-56 overflow-hidden bg-charcoal"
    >
      {/* Parallax background */}
      <motion.div style={{ y: imgY }} className="absolute inset-0 scale-[1.18]">
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=85"
          alt="Luxury interior"
          fill
          className="object-cover opacity-25"
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal/90" />

      {/* Decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 md:px-16 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease }}
          className="font-outfit text-[0.6rem] tracking-[0.42em] uppercase text-gold mb-10"
        >
          Begin Your Project
        </motion.p>

        {["Every exceptional", "space begins with", "a conversation."].map(
          (line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h2
                initial={{ y: "105%" }}
                animate={isInView ? { y: "0%" } : {}}
                transition={{ delay: 0.08 + i * 0.1, duration: 1.1, ease }}
                className={`font-cormorant text-[12vw] md:text-[7.5vw] font-light text-warm-white leading-[1.0] ${
                  i === 2 ? "italic" : ""
                }`}
              >
                {line}
              </motion.h2>
            </div>
          )
        )}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 0.9, ease }}
          className="font-outfit text-[0.84rem] text-warm-white/45 leading-relaxed max-w-md mx-auto mt-10 mb-14"
        >
          We accept a limited number of new commissions each year. Reach out
          to discuss your vision and timeline.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.55, duration: 0.9, ease }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <a
            href="#contact"
            className="font-outfit text-[0.66rem] tracking-[0.24em] uppercase px-12 py-4.5 bg-warm-white text-charcoal hover:bg-gold hover:text-warm-white transition-all duration-500 group"
          >
            Book a Consultation
          </a>
          <a
            href="#portfolio"
            className="font-outfit text-[0.66rem] tracking-[0.24em] uppercase text-warm-white/45 hover:text-warm-white transition-colors duration-300 flex items-center gap-2"
          >
            View Our Work
            <span>→</span>
          </a>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.65, duration: 1.2, ease }}
          className="mt-20 h-px bg-gradient-to-r from-transparent via-warm-white/15 to-transparent origin-center"
        />

        {/* Credentials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {["AD100 List 2024", "ASID Member", "LEED Certified", "15 Years"].map(
            (item) => (
              <p
                key={item}
                className="font-outfit text-[0.58rem] tracking-[0.3em] uppercase text-warm-white/22"
              >
                {item}
              </p>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
