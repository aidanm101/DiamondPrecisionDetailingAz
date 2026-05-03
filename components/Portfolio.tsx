"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

const projects = [
  {
    id: "001",
    title: "Pacific Heights Residence",
    category: "Residential",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    aspect: "aspect-[3/4]",
  },
  {
    id: "002",
    title: "Noe Valley Townhouse",
    category: "Residential",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    aspect: "aspect-[4/3]",
  },
  {
    id: "003",
    title: "Hayes Valley Boutique",
    category: "Hospitality",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80",
    aspect: "aspect-[3/4]",
  },
  {
    id: "004",
    title: "Castro Penthouse",
    category: "Residential",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    aspect: "aspect-[4/3]",
  },
  {
    id: "005",
    title: "Financial District HQ",
    category: "Commercial",
    year: "2022",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    aspect: "aspect-[3/4]",
  },
  {
    id: "006",
    title: "Marin County Villa",
    category: "Residential",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=800&q=80",
    aspect: "aspect-[4/3]",
  },
];

function ProjectCard({ project, index, isInView }: {
  project: (typeof projects)[number];
  index: number;
  isInView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.07 * index, ...spring }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={clsx("relative overflow-hidden rounded-xl group", project.aspect)}
    >
      <Image
        src={project.image}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        sizes="(max-width: 768px) 100vw, 33vw"
      />

      {/* Persistent label */}
      <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
        <span className="font-outfit text-[0.58rem] tracking-[0.24em] uppercase text-warm-white/60">
          {project.id}
        </span>
      </div>

      {/* Hover overlay */}
      <motion.div
        animate={{
          opacity: hovered ? 1 : 0,
          y: hovered ? 0 : 12,
        }}
        transition={spring}
        className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent z-10 flex flex-col justify-end p-6"
      >
        <div className="flex items-end justify-between">
          <div>
            <p className="font-outfit text-[0.6rem] tracking-[0.24em] uppercase text-warm-white/60 mb-2">
              {project.category} &mdash; {project.year}
            </p>
            <h3 className="font-cormorant text-2xl font-light text-warm-white leading-tight">
              {project.title}
            </h3>
          </div>
          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-warm-white/15 flex items-center justify-center ml-4">
            <ArrowUpRight size={15} className="text-warm-white" />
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
    <section id="portfolio" className="py-28 md:py-36 px-8 md:px-16 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={spring}
              className="font-outfit text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-4"
            >
              Selected Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08, ...spring }}
              className="font-cormorant text-5xl md:text-6xl font-light text-charcoal leading-[1.05]"
            >
              Portfolio
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, ...spring }}
            className="flex items-center gap-4"
          >
            <span className="font-cormorant text-5xl font-light text-sand">
              06
            </span>
            <span className="font-outfit text-[0.72rem] tracking-widest uppercase text-stone">
              Recent Projects
            </span>
          </motion.div>
        </div>

        {/* Masonry columns */}
        <div className="columns-1 md:columns-3 gap-4 space-y-0">
          {/* Col 1 offset */}
          <div className="break-inside-avoid mb-4">
            <ProjectCard project={projects[0]} index={0} isInView={isInView} />
          </div>
          <div className="break-inside-avoid mb-4">
            <ProjectCard project={projects[3]} index={3} isInView={isInView} />
          </div>

          {/* Col 2 */}
          <div className="break-inside-avoid mb-4 md:mt-16">
            <ProjectCard project={projects[1]} index={1} isInView={isInView} />
          </div>
          <div className="break-inside-avoid mb-4">
            <ProjectCard project={projects[4]} index={4} isInView={isInView} />
          </div>

          {/* Col 3 */}
          <div className="break-inside-avoid mb-4">
            <ProjectCard project={projects[2]} index={2} isInView={isInView} />
          </div>
          <div className="break-inside-avoid mb-4">
            <ProjectCard project={projects[5]} index={5} isInView={isInView} />
          </div>
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, ...spring }}
          className="flex justify-center mt-16"
        >
          <a
            href="#contact"
            className="font-outfit text-[0.7rem] tracking-[0.2em] uppercase px-10 py-4 border border-charcoal text-charcoal hover:bg-charcoal hover:text-warm-white transition-all duration-300"
          >
            Start Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
