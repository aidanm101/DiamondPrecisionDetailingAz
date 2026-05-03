"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

const services = [
  {
    id: "01",
    title: "Residential Design",
    description:
      "Complete transformation of private residences — from initial concept through final installation. Every room considered as a whole.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80",
    dark: false,
    gridClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: "02",
    title: "Design Consultation",
    description:
      "Strategic direction for clients who wish to steer their own project with expert guidance.",
    image: null,
    dark: true,
    gridClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "03",
    title: "Commercial & Hospitality",
    description:
      "Workplaces, hotels, and retail environments engineered to perform and endure.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    dark: false,
    gridClass: "md:col-span-1 md:row-span-2",
  },
  {
    id: "04",
    title: "Renovation Direction",
    description:
      "Expert stewardship of structural and architectural interventions.",
    image: null,
    dark: false,
    gridClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "05",
    title: "Material & Art Curation",
    description:
      "Sourcing rare materials, bespoke furniture, and original artworks globally.",
    image: null,
    dark: true,
    gridClass: "md:col-span-1 md:row-span-1",
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="services" className="py-28 md:py-36 px-8 md:px-16 bg-cream">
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
              What We Do
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08, ...spring }}
              className="font-cormorant text-5xl md:text-6xl font-light text-charcoal leading-[1.05]"
            >
              Services
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, ...spring }}
            className="font-outfit text-[0.85rem] text-stone max-w-xs leading-relaxed"
          >
            Five disciplines, one coherent vision. We offer the full spectrum
            of interior design — from strategy to the final object placement.
          </motion.p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-3 md:h-[780px]">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.06 * i, ...spring }}
              onHoverStart={() => setHovered(service.id)}
              onHoverEnd={() => setHovered(null)}
              className={clsx(
                "relative overflow-hidden rounded-2xl group cursor-default",
                service.gridClass,
                service.dark
                  ? "bg-charcoal"
                  : service.image
                  ? "bg-stone/20"
                  : "bg-warm-white"
              )}
            >
              {/* Background image */}
              {service.image && (
                <div className="absolute inset-0">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                  <div
                    className={clsx(
                      "absolute inset-0 transition-opacity duration-500",
                      hovered === service.id
                        ? "bg-charcoal/55"
                        : "bg-charcoal/30"
                    )}
                  />
                </div>
              )}

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8 min-h-[200px] md:min-h-0">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p
                      className={clsx(
                        "font-outfit text-[0.6rem] tracking-[0.3em] uppercase mb-3",
                        service.image || service.dark
                          ? "text-warm-white/50"
                          : "text-gold"
                      )}
                    >
                      {service.id}
                    </p>
                    <h3
                      className={clsx(
                        "font-cormorant text-2xl md:text-3xl font-light",
                        service.image || service.dark
                          ? "text-warm-white"
                          : "text-charcoal"
                      )}
                    >
                      {service.title}
                    </h3>
                    <motion.p
                      animate={{
                        opacity: hovered === service.id ? 1 : 0,
                        y: hovered === service.id ? 0 : 8,
                      }}
                      transition={spring}
                      className={clsx(
                        "font-outfit text-[0.8rem] leading-relaxed mt-3 max-w-[260px]",
                        service.image || service.dark
                          ? "text-warm-white/75"
                          : "text-stone"
                      )}
                    >
                      {service.description}
                    </motion.p>
                  </div>
                  <motion.div
                    animate={{
                      opacity: hovered === service.id ? 1 : 0,
                      scale: hovered === service.id ? 1 : 0.8,
                    }}
                    transition={spring}
                    className={clsx(
                      "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center",
                      service.image || service.dark
                        ? "bg-warm-white/15"
                        : "bg-charcoal/10"
                    )}
                  >
                    <ArrowUpRight
                      size={16}
                      className={
                        service.image || service.dark
                          ? "text-warm-white"
                          : "text-charcoal"
                      }
                    />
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
