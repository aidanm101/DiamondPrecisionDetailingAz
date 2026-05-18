"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const spring = { type: "spring" as const, stiffness: 80, damping: 22 };

export default function BeforeAfter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [position, setPosition] = useState(42);
  const [dragging, setDragging] = useState(false);

  const updatePos = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - left) / width) * 100));
    setPosition(pct);
  }, []);

  return (
    <section ref={sectionRef} className="py-32 md:py-44 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        {/* Header */}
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
            transition={{ delay: 0.15, ...spring }}
            className="font-outfit text-[0.6rem] tracking-[0.38em] uppercase text-gold"
          >
            Transformation
          </motion.p>
        </div>

        <div className="overflow-hidden mb-12">
          <motion.h2
            initial={{ y: "105%" }}
            animate={isInView ? { y: "0%" } : {}}
            transition={{ delay: 0.1, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="font-cormorant text-5xl md:text-6xl font-light text-charcoal leading-[1.05]"
          >
            Before & After
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, ...spring }}
          className="font-outfit text-[0.82rem] text-stone leading-relaxed max-w-md mb-14"
        >
          Drag to reveal the transformation. Each project begins with
          listening — and ends with a space that feels inevitable.
        </motion.p>

        {/* Comparison slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, ...spring }}
          ref={containerRef}
          className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden select-none cursor-ew-resize"
          onMouseMove={(e) => dragging && updatePos(e.clientX)}
          onMouseDown={(e) => { setDragging(true); updatePos(e.clientX); }}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
          onTouchMove={(e) => updatePos(e.touches[0].clientX)}
          onTouchStart={(e) => updatePos(e.touches[0].clientX)}
        >
          {/* After (right/base) */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=85"
              alt="After — completed interior"
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
            <div className="absolute top-5 right-5 bg-charcoal/80 backdrop-blur-sm px-4 py-2">
              <span className="font-outfit text-[0.58rem] tracking-[0.28em] uppercase text-warm-white/70">
                After
              </span>
            </div>
          </div>

          {/* Before (left/clipped) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              src="https://images.unsplash.com/photo-1574739782594-db4ead022697?w=1600&q=85"
              alt="Before — original space"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-charcoal/25" />
            <div className="absolute top-5 left-5 bg-charcoal/80 backdrop-blur-sm px-4 py-2">
              <span className="font-outfit text-[0.58rem] tracking-[0.28em] uppercase text-warm-white/70">
                Before
              </span>
            </div>
          </div>

          {/* Divider line */}
          <div
            className="absolute top-0 bottom-0 w-px bg-warm-white/80 pointer-events-none z-20"
            style={{ left: `${position}%` }}
          >
            {/* Handle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-warm-white shadow-xl flex items-center justify-center gap-1.5">
              <span className="text-charcoal/70 text-[0.65rem] leading-none select-none">◂▸</span>
            </div>
          </div>
        </motion.div>

        {/* Project info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, ...spring }}
          className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <p className="font-cormorant text-2xl font-light text-charcoal">
              Pacific Heights Residence
            </p>
            <p className="font-outfit text-[0.7rem] text-stone mt-1">
              Complete residential transformation — 2024
            </p>
          </div>
          <a
            href="#contact"
            className="font-outfit text-[0.64rem] tracking-[0.22em] uppercase text-charcoal border-b border-charcoal/40 pb-0.5 hover:border-gold hover:text-gold transition-all duration-300 self-start md:self-auto"
          >
            Begin Your Transformation →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
