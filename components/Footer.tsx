const studioLinks = [
  { label: "Our Philosophy", href: "#philosophy" },
  { label: "Selected Work", href: "#portfolio" },
  { label: "The Process", href: "#process" },
  { label: "Press & Awards", href: "#" },
];

const serviceLinks = [
  { label: "Residential Design", href: "#services" },
  { label: "Commercial Spaces", href: "#services" },
  { label: "Design Consultation", href: "#services" },
  { label: "Material Curation", href: "#services" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal px-8 md:px-16 pt-20 pb-10">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-14 pb-16 border-b border-warm-white/8">
          <div>
            <p className="font-cormorant text-[1.4rem] font-medium tracking-[0.3em] text-warm-white uppercase mb-2">
              Mercer
            </p>
            <p className="font-outfit text-[0.56rem] tracking-[0.3em] uppercase text-gold/60 mb-6">
              Interior Design
            </p>
            <p className="font-outfit text-[0.8rem] text-warm-white/35 leading-[1.9] max-w-xs">
              Interior design of uncommon intention. San Francisco, since 2009.
            </p>
            <div className="flex gap-6 mt-8">
              {["Instagram", "Pinterest", "LinkedIn"].map((p) => (
                <a
                  key={p}
                  href="#"
                  className="font-outfit text-[0.58rem] tracking-[0.22em] uppercase text-warm-white/28 hover:text-warm-white/65 transition-colors duration-300"
                >
                  {p}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-outfit text-[0.55rem] tracking-[0.32em] uppercase text-warm-white/25 mb-7">
              Studio
            </p>
            <nav className="flex flex-col gap-4">
              {studioLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-outfit text-[0.8rem] text-warm-white/45 hover:text-warm-white/80 transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="font-outfit text-[0.55rem] tracking-[0.32em] uppercase text-warm-white/25 mb-7">
              Services
            </p>
            <nav className="flex flex-col gap-4">
              {serviceLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-outfit text-[0.8rem] text-warm-white/45 hover:text-warm-white/80 transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-outfit text-[0.62rem] text-warm-white/20">
            &copy; {new Date().getFullYear()} Mercer Studio. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service"].map((t) => (
              <a
                key={t}
                href="#"
                className="font-outfit text-[0.62rem] text-warm-white/20 hover:text-warm-white/50 transition-colors duration-300"
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
