"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import clsx from "clsx";

const spring = { type: "spring" as const, stiffness: 80, damping: 22 };

const services = [
  {
    id: "01",
    title: "Residential Design",
    description:
      "Complete transformation of private residences — from concept through final installation. Every room considered as a whole.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=85",
    span: "md:col-span-2 md:row-span-2",
    dark: false,
  },
  {
    id: "02",
    title: "Design Consultation",
    description:
      "Strategic direction for clients who wish to steer their own project with expert guidance.",
    image: null,
    span: "md:col-span-1 md:row-span-1",
    dark: true,
  },
  {
    id: "03",
    title: "Commercial & Hospitality",
    description:
      "Workplaces, hotels, and retail environments engineered to perform and endure.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=85",
    span: "md:col-span-1 md:row-span-2",
    dark: false,
  },
  {
    id: "04",
    title: "Renovation Direction",
    description:
      "Expert stewardship of structural and architectural interventions.",
    image: null,
    span: "md:col-span-1 md:row-span-1",
    dark: false,
  },
  {
    id: "05",
    title: "Material & Art Curation",
    description:
      "Sourcing rare materials, bespoke furniture, and original artworks globally.",
    image: null,
    span: "md:col-span-1 md:row-span-1",
    dark: true,
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="services" className="py-32 md:py-44 px-8 md:px-16 bg-cream">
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
                What We Do
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "105%" }}
                animate={isInView ? { y: "0%" } : {}}
                transition={{ delay: 0.1, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="font-cormorant text-5xl md:text-6xl font-light text-charcoal leading-[1.05]"
              >
                Services
              </motion.h2>
            </div>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, ...spring }}
            className="font-outfit text-[0.82rem] text-stone max-w-xs leading-relaxed"
          >
            Five disciplines, one coherent vision. The full spectrum of
            interior design — from strategy to final object placement.
          </motion.p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-2.5 md:h-[800px]">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.06 * i, ...spring }}
              onHoverStart={() => setHovered(s.id)}
              onHoverEnd={() => setHovered(null)}
              className={clsx(
                "relative overflow-hidden group",
                s.span,
                s.dark ? "bg-charcoal" : s.image ? "bg-stone/20" : "bg-warm-white"
              )}
            >
              {s.image && (
                <div className="absolute inset-0">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width:768px) 100vw, 40vw"
                  />
                  <div
                    className={clsx(
                      "absolute inset-0 transition-opacity duration-500",
                      hovered === s.id ? "bg-charcoal/58" : "bg-charcoal/32"
                    )}
                  />
                </div>
              )}

              <div className="relative z-10 h-full flex flex-col justify-end p-7 md:p-9 min-h-[220px] md:min-h-0">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p
                      className={clsx(
                        "font-outfit text-[0.55rem] tracking-[0.32em] uppercase mb-3",
                        s.image || s.dark ? "text-warm-white/40" : "text-gold/80"
                      )}
                    >
                      {s.id}
                    </p>
                    <h3
                      className={clsx(
                        "font-cormorant text-2xl md:text-3xl font-light",
                        s.image || s.dark ? "text-warm-white" : "text-charcoal"
                      )}
                    >
                      {s.title}
                    </h3>
                    <motion.p
                      animate={{ opacity: hovered === s.id ? 1 : 0, y: hovered === s.id ? 0 : 10 }}
                      transition={spring}
                      className={clsx(
                        "font-outfit text-[0.78rem] leading-relaxed mt-3 max-w-[260px]",
                        s.image || s.dark ? "text-warm-white/70" : "text-stone"
                      )}
                    >
                      {s.description}
                    </motion.p>
                  </div>
                  <motion.div
                    animate={{
                      opacity: hovered === s.id ? 1 : 0,
                      scale: hovered === s.id ? 1 : 0.7,
                    }}
                    transition={spring}
                    className={clsx(
                      "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm",
                      s.image || s.dark ? "bg-warm-white/15 text-warm-white" : "bg-charcoal/10 text-charcoal"
                    )}
                  >
                    ↗
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
