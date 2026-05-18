"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 50, stiffness: 80 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 80 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    setMounted(true);
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set(((e.clientX - cx) / cx) * 18);
      mouseY.set(((e.clientY - cy) / cy) * 12);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden bg-charcoal">
      {/* Parallax image */}
      <motion.div
        style={{ y: imgY, x: springX, rotateX: mounted ? springY : 0 }}
        className="absolute inset-0 scale-[1.18]"
      >
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=85"
          alt="Mercer Studio — signature residence"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/65 via-charcoal/30 to-charcoal/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/50 via-transparent to-transparent" />
      </motion.div>

      {/* Mouse-following light */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 40% 40% at calc(50% + ${springX.get()}px) calc(50% + ${springY.get()}px), rgba(184,148,98,0.06) 0%, transparent 70%)`,
        }}
      />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24 px-8 md:px-16"
      >
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1.0, ease }}
          className="font-outfit text-[0.58rem] tracking-[0.4em] uppercase text-warm-white/50 mb-8"
        >
          Est. 2009 &mdash; San Francisco, CA
        </motion.p>

        {/* Headline */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ delay: 0.45, duration: 1.1, ease }}
            className="font-cormorant text-[15vw] md:text-[9.5vw] lg:text-[8vw] leading-[0.86] font-light text-warm-white"
          >
            Spaces
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ delay: 0.55, duration: 1.1, ease }}
            className="font-cormorant text-[15vw] md:text-[9.5vw] lg:text-[8vw] leading-[0.86] font-light text-warm-white italic"
          >
            that endure.
          </motion.h1>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.9, ease }}
            className="font-outfit text-[0.82rem] text-warm-white/55 leading-[1.9] max-w-[260px]"
          >
            Interior design for the discerning few. We craft environments
            that outlast every trend.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.9, ease }}
            className="flex items-center gap-8"
          >
            <a
              href="#portfolio"
              className="font-outfit text-[0.64rem] tracking-[0.22em] uppercase px-8 py-3.5 bg-warm-white text-charcoal hover:bg-gold hover:text-warm-white transition-all duration-400"
            >
              View Our Work
            </a>
            <a
              href="#process"
              className="font-outfit text-[0.64rem] tracking-[0.22em] uppercase text-warm-white/55 hover:text-warm-white transition-colors duration-300 flex items-center gap-2 group"
            >
              Our Process
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating stats */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 1.0, ease }}
        className="absolute top-1/2 right-10 -translate-y-1/2 hidden lg:flex flex-col gap-8 z-10"
      >
        {[
          { n: "150+", l: "Projects" },
          { n: "15", l: "Years" },
          { n: "AD100", l: "Ranked" },
        ].map(({ n, l }) => (
          <div key={l} className="text-right">
            <p className="font-cormorant text-3xl font-light text-warm-white">{n}</p>
            <p className="font-outfit text-[0.55rem] tracking-[0.28em] uppercase text-warm-white/35 mt-0.5">{l}</p>
          </div>
        ))}
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="font-outfit text-[0.52rem] tracking-[0.4em] uppercase text-warm-white/30">
          Scroll
        </span>
        <motion.div
          animate={{ scaleY: [1, 0.2, 1], opacity: [0.35, 0.8, 0.35] }}
          transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-warm-white/50 to-transparent origin-top"
        />
      </motion.div>
    </section>
  );
}
