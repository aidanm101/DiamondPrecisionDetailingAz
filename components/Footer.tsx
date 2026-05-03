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
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-14 pb-16 border-b border-warm-white/10">
          {/* Brand */}
          <div>
            <p className="font-cormorant text-[1.5rem] font-medium tracking-[0.22em] text-warm-white uppercase mb-5">
              Mercer
            </p>
            <p className="font-outfit text-[0.82rem] text-warm-white/45 leading-[1.9] max-w-xs">
              Interior design of uncommon intention. San Francisco, since 2009.
            </p>
            <div className="flex gap-5 mt-8">
              {["Instagram", "Pinterest", "LinkedIn"].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="font-outfit text-[0.6rem] tracking-[0.2em] uppercase text-warm-white/35 hover:text-warm-white/80 transition-colors duration-200"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>

          {/* Studio links */}
          <div>
            <p className="font-outfit text-[0.58rem] tracking-[0.3em] uppercase text-warm-white/30 mb-6">
              Studio
            </p>
            <nav className="flex flex-col gap-3.5">
              {studioLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-outfit text-[0.82rem] text-warm-white/55 hover:text-warm-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Services links */}
          <div>
            <p className="font-outfit text-[0.58rem] tracking-[0.3em] uppercase text-warm-white/30 mb-6">
              Services
            </p>
            <nav className="flex flex-col gap-3.5">
              {serviceLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-outfit text-[0.82rem] text-warm-white/55 hover:text-warm-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-outfit text-[0.65rem] text-warm-white/25">
            &copy; {new Date().getFullYear()} Mercer Studio. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a
              href="#"
              className="font-outfit text-[0.65rem] text-warm-white/25 hover:text-warm-white/55 transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="font-outfit text-[0.65rem] text-warm-white/25 hover:text-warm-white/55 transition-colors duration-200"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
