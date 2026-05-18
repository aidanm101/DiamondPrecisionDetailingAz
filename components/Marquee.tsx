"use client";

const items = [
  "Residential Design",
  "Material Curation",
  "Commercial Spaces",
  "Space Planning",
  "Lighting Design",
  "Custom Millwork",
  "Art Sourcing",
  "Project Direction",
  "Renovation Oversight",
  "Furniture Selection",
];

export default function Marquee() {
  const repeated = [...items, ...items, ...items];

  return (
    <div className="bg-charcoal py-4 overflow-hidden select-none border-y border-warm-white/5">
      <div className="flex gap-0 whitespace-nowrap animate-marquee">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-cormorant text-[1.15rem] font-light text-warm-white/40 px-6 inline-flex items-center gap-6"
          >
            {item}
            <span className="text-gold/50 text-lg leading-none">&middot;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
