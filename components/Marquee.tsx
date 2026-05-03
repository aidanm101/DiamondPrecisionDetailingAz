"use client";

const items = [
  "Residential Design",
  "Commercial Spaces",
  "Material Curation",
  "Space Planning",
  "Furniture Selection",
  "Lighting Design",
  "Custom Millwork",
  "Art Sourcing",
  "Project Direction",
  "Renovation Oversight",
];

export default function Marquee() {
  const repeated = [...items, ...items];

  return (
    <div className="bg-charcoal py-[1.1rem] overflow-hidden select-none">
      <div className="flex gap-0 whitespace-nowrap animate-marquee">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-cormorant text-xl font-light text-warm-white/60 px-7 inline-flex items-center gap-7"
          >
            {item}
            <span className="text-gold text-2xl leading-none">&middot;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
