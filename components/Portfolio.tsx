"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import clsx from "clsx";

const spring = { type: "spring" as const, stiffness: 80, damping: 22 };

const projects = [
  {
    id: "001",
    title: "Pacific Heights Residence",
    category: "Residential",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=85",
    aspect: "aspect-[3/4]",
  },
  {
    id: "002",
    title: "Noe Valley Townhouse",
    category: "Residential",
    year: "2023",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=85",
    aspect: "aspect-[4/3]",
  },
  {
    id: "003",
    title: "Hayes Valley Boutique",
    category: "Hospitality",
    year: "2024",
    image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=900&q=85",
    aspect: "aspect-[3/4]",
  },
  {
    id: "004",
    title: "Castro Penthouse",
    category: "Residential",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=85",
    aspect: "aspect-[4/3]",
  },
  {
    id: "005",
    title: "Financial District HQ",
    category: "Commercial",
    year: "2022",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=85",
    aspect: "aspect-[3/4]",
  },
  {
    id: "006",
    title: "Marin County Villa",
    category: "Residential",
    year: "2024",
    image: "https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=900&q=85",
    aspect: "aspect-[4/3]",
  },
];

function Card({ p, index, isInView }: { p: (typeof projects)[number]; index: number; isInView: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.07 * index, ...spring }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={clsx("relative overflow-hidden group", p.aspect)}
    >
      <Image
        src={p.image}
        alt={p.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        sizes="(max-width:768px) 100vw, 33vw"
      />

      {/* ID tag */}
      <div className="absolute top-4 left-4 z-10">
        <span className="font-outfit text-[0.54rem] tracking-[0.28em] uppercase text-warm-white/50">
          {p.id}
        </span>
      </div>

      {/* Hover overlay */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 14 }}
        transition={spring}
        className="absolute inset-0 bg-gradient-to-t from-charcoal/82 via-charcoal/28 to-transparent z-10 flex flex-col justify-end p-6"
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-outfit text-[0.56rem] tracking-[0.26em] uppercase text-warm-white/55 mb-2">
              {p.category} &mdash; {p.year}
            </p>
            <h3 className="font-cormorant text-2xl font-light text-warm-white leading-tight">
              {p.title}
            </h3>
          </div>
          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-warm-white/15 flex items-center justify-center text-warm-white text-sm">
            ↗
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="portfolio" className="py-32 md:py-44 px-8 md:px-16 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-8">
          <div>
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
                Selected Work
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "105%" }}
                animate={isInView ? { y: "0%" } : {}}
                transition={{ delay: 0.1, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="font-cormorant text-5xl md:text-6xl font-light text-charcoal leading-[1.05]"
              >
                Portfolio
              </motion.h2>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, ...spring }}
            className="flex items-baseline gap-3"
          >
            <span className="font-cormorant text-6xl font-light text-sand/60">06</span>
            <span className="font-outfit text-[0.65rem] tracking-[0.26em] uppercase text-stone">
              Recent Projects
            </span>
          </motion.div>
        </div>

        {/* Masonry */}
        <div className="columns-1 md:columns-3 gap-2.5 space-y-0">
          <div className="break-inside-avoid mb-2.5">
            <Card p={projects[0]} index={0} isInView={isInView} />
          </div>
          <div className="break-inside-avoid mb-2.5">
            <Card p={projects[3]} index={3} isInView={isInView} />
          </div>
          <div className="break-inside-avoid mb-2.5 md:mt-14">
            <Card p={projects[1]} index={1} isInView={isInView} />
          </div>
          <div className="break-inside-avoid mb-2.5">
            <Card p={projects[4]} index={4} isInView={isInView} />
          </div>
          <div className="break-inside-avoid mb-2.5">
            <Card p={projects[2]} index={2} isInView={isInView} />
          </div>
          <div className="break-inside-avoid mb-2.5">
            <Card p={projects[5]} index={5} isInView={isInView} />
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, ...spring }}
          className="flex justify-center mt-16"
        >
          <a
            href="#contact"
            className="font-outfit text-[0.66rem] tracking-[0.24em] uppercase px-10 py-4 border border-charcoal/50 text-charcoal hover:bg-charcoal hover:text-warm-white transition-all duration-400"
          >
            Start Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
