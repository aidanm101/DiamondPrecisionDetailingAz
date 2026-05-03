"use client";

import { useRef, useState, FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 md:py-36 px-8 md:px-16 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="mb-20">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={spring}
            className="font-outfit text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-5"
          >
            Get in Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, ...spring }}
            className="font-cormorant text-5xl md:text-6xl font-light text-charcoal leading-[1.05] max-w-lg"
          >
            Begin a Conversation
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-16 md:gap-24 items-start">
          {/* ── Form ── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, ...spring }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={spring}
                className="py-20 text-center"
              >
                <p className="font-cormorant text-4xl font-light text-charcoal mb-4">
                  Thank you.
                </p>
                <p className="font-outfit text-[0.85rem] text-stone">
                  We will be in touch within one business day.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-0">
                {/* Name */}
                <div className="group border-b border-sand/70 pb-4 pt-4 focus-within:border-charcoal transition-colors duration-300">
                  <label className="block font-outfit text-[0.6rem] tracking-[0.26em] uppercase text-stone mb-2 group-focus-within:text-charcoal transition-colors duration-200">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-transparent font-outfit text-base text-charcoal placeholder:text-sand/80 outline-none"
                  />
                </div>

                {/* Email */}
                <div className="group border-b border-sand/70 pb-4 pt-6 focus-within:border-charcoal transition-colors duration-300">
                  <label className="block font-outfit text-[0.6rem] tracking-[0.26em] uppercase text-stone mb-2 group-focus-within:text-charcoal transition-colors duration-200">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full bg-transparent font-outfit text-base text-charcoal placeholder:text-sand/80 outline-none"
                  />
                </div>

                {/* Message */}
                <div className="group border-b border-sand/70 pb-4 pt-6 focus-within:border-charcoal transition-colors duration-300">
                  <label className="block font-outfit text-[0.6rem] tracking-[0.26em] uppercase text-stone mb-2 group-focus-within:text-charcoal transition-colors duration-200">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Describe your space, your vision, your timeline…"
                    className="w-full bg-transparent font-outfit text-base text-charcoal placeholder:text-sand/80 outline-none resize-none leading-relaxed"
                  />
                </div>

                <div className="pt-10">
                  <button
                    type="submit"
                    className="font-outfit text-[0.7rem] tracking-[0.2em] uppercase px-10 py-4 bg-charcoal text-warm-white hover:bg-gold transition-colors duration-300"
                  >
                    Send Enquiry
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* ── Contact info ── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, ...spring }}
            className="space-y-10 pt-4"
          >
            <div>
              <p className="font-outfit text-[0.6rem] tracking-[0.26em] uppercase text-stone mb-3">
                Studio
              </p>
              <div className="flex gap-3 items-start text-charcoal">
                <MapPin size={15} className="text-gold mt-0.5 flex-shrink-0" />
                <p className="font-outfit text-[0.88rem] leading-relaxed">
                  340 Pine Street, Suite 1100
                  <br />
                  San Francisco, CA 94104
                </p>
              </div>
            </div>

            <div>
              <p className="font-outfit text-[0.6rem] tracking-[0.26em] uppercase text-stone mb-3">
                Contact
              </p>
              <div className="space-y-3">
                <a
                  href="mailto:studio@mercer.co"
                  className="flex gap-3 items-center text-charcoal hover:text-gold transition-colors duration-200 group"
                >
                  <Mail size={15} className="text-gold flex-shrink-0" />
                  <span className="font-outfit text-[0.88rem]">
                    studio@mercer.co
                  </span>
                </a>
                <a
                  href="tel:+14155550180"
                  className="flex gap-3 items-center text-charcoal hover:text-gold transition-colors duration-200 group"
                >
                  <Phone size={15} className="text-gold flex-shrink-0" />
                  <span className="font-outfit text-[0.88rem]">
                    +1 (415) 555-0180
                  </span>
                </a>
              </div>
            </div>

            <div>
              <p className="font-outfit text-[0.6rem] tracking-[0.26em] uppercase text-stone mb-3">
                Hours
              </p>
              <p className="font-outfit text-[0.88rem] text-stone leading-relaxed">
                Monday &ndash; Friday
                <br />
                9:00 am &ndash; 6:00 pm PST
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
