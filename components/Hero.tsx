"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.75], ["0%", "8%"]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen bg-warm-white overflow-hidden"
    >
      {/* Giant background index numeral */}
      <div
        aria-hidden
        className="absolute -bottom-8 -left-4 font-cormorant text-[38vw] font-light text-sand/25 leading-none select-none pointer-events-none z-0"
      >
        01
      </div>

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 h-full flex flex-col md:flex-row"
      >
        {/* ── Left content ── */}
        <div className="flex-1 flex flex-col justify-end pb-20 px-8 md:px-16 pt-24 md:pt-0">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, ...spring }}
            className="font-outfit text-[0.65rem] tracking-[0.32em] uppercase text-stone mb-10"
          >
            Est. 2009 &mdash; San Francisco, CA
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 44 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, ...spring }}
            className="font-cormorant text-[13vw] md:text-[8.5vw] leading-[0.88] font-light text-charcoal"
          >
            Spaces
            <br />
            that{" "}
            <em className="italic font-light">breathe.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, ...spring }}
            className="font-outfit text-stone text-sm leading-[1.8] max-w-[280px] mt-9"
          >
            Interior design for the discerning few. We craft environments that
            endure far beyond trend.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, ...spring }}
            className="flex flex-wrap items-center gap-6 mt-12"
          >
            <a
              href="#portfolio"
              className="font-outfit text-[0.7rem] tracking-[0.18em] uppercase px-8 py-3.5 bg-charcoal text-warm-white hover:bg-gold transition-colors duration-400"
            >
              View Our Work
            </a>
            <a
              href="#process"
              className="font-outfit text-[0.7rem] tracking-[0.18em] uppercase text-stone hover:text-charcoal transition-colors duration-200 flex items-center gap-2 group"
            >
              Our Process
              <ArrowDownRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
          </motion.div>
        </div>

        {/* ── Right image ── */}
        <div className="hidden md:block w-[42%] relative py-12 pr-12 pl-4">
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, ...spring }}
            className="relative h-full rounded-[1.5rem] overflow-hidden"
          >
            <motion.div style={{ y: imageY }} className="absolute inset-0 scale-[1.15]">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80"
                alt="Mercer Studio — residential project"
                fill
                className="object-cover"
                priority
                sizes="42vw"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />
          </motion.div>

          {/* Floating stat badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, ...spring }}
            className="absolute bottom-24 left-0 bg-warm-white/95 backdrop-blur-sm px-7 py-5 rounded-2xl shadow-sm"
          >
            <p className="font-cormorant text-[2.4rem] font-medium leading-none text-charcoal">
              150+
            </p>
            <p className="font-outfit text-[0.62rem] tracking-[0.28em] uppercase text-stone mt-2">
              Projects Completed
            </p>
          </motion.div>

          {/* Award label */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0, ...spring }}
            className="absolute top-24 right-20 bg-charcoal/90 backdrop-blur-sm px-5 py-3 rounded-xl"
          >
            <p className="font-outfit text-[0.6rem] tracking-[0.2em] uppercase text-warm-white/70">
              AD100 List
            </p>
            <p className="font-cormorant text-xl text-warm-white mt-0.5">
              2024
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.7 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="font-outfit text-[0.6rem] tracking-[0.32em] uppercase text-stone">
          Scroll
        </span>
        <motion.div
          animate={{ scaleY: [1, 0.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-stone/60 to-transparent origin-top"
        />
      </motion.div>
    </section>
  );
}
