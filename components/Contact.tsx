"use client";

import { useRef, useState, FormEvent } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const spring = { type: "spring" as const, stiffness: 80, damping: 22 };
const ease = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 md:py-44 px-8 md:px-16 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref}>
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
              Get in Touch
            </motion.p>
          </div>
          <div className="overflow-hidden mb-20">
            <motion.h2
              initial={{ y: "105%" }}
              animate={isInView ? { y: "0%" } : {}}
              transition={{ delay: 0.1, duration: 1.0, ease }}
              className="font-cormorant text-5xl md:text-6xl font-light text-charcoal leading-[1.05] max-w-lg"
            >
              Begin a Conversation
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-16 md:gap-28">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, ...spring }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="thanks"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={spring}
                  className="py-24 flex flex-col items-start gap-5"
                >
                  <div className="w-12 h-px bg-gold" />
                  <p className="font-cormorant text-4xl font-light text-charcoal">
                    Thank you.
                  </p>
                  <p className="font-outfit text-[0.84rem] text-stone leading-relaxed">
                    We will be in touch within one business day.
                  </p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-0">
                  {[
                    { label: "Full Name", key: "name", type: "text", placeholder: "Your name" },
                    { label: "Email Address", key: "email", type: "email", placeholder: "your@email.com" },
                  ].map((field) => (
                    <div
                      key={field.key}
                      className="group border-b border-sand/60 pb-4 pt-5 focus-within:border-charcoal transition-colors duration-400"
                    >
                      <label className="block font-outfit text-[0.56rem] tracking-[0.3em] uppercase text-stone/70 mb-2 group-focus-within:text-charcoal transition-colors duration-300">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        required
                        value={form[field.key as "name" | "email"]}
                        onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                        placeholder={field.placeholder}
                        className="w-full bg-transparent font-outfit text-base text-charcoal placeholder:text-sand/70 outline-none"
                      />
                    </div>
                  ))}
                  <div className="group border-b border-sand/60 pb-4 pt-5 focus-within:border-charcoal transition-colors duration-400">
                    <label className="block font-outfit text-[0.56rem] tracking-[0.3em] uppercase text-stone/70 mb-2 group-focus-within:text-charcoal transition-colors duration-300">
                      Tell Us About Your Project
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe your space, your vision, your timeline…"
                      className="w-full bg-transparent font-outfit text-base text-charcoal placeholder:text-sand/70 outline-none resize-none leading-relaxed"
                    />
                  </div>
                  <div className="pt-10">
                    <button
                      type="submit"
                      className="font-outfit text-[0.64rem] tracking-[0.24em] uppercase px-10 py-4 bg-charcoal text-warm-white hover:bg-gold transition-all duration-400"
                    >
                      Send Enquiry
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.32, ...spring }}
            className="space-y-12 pt-5"
          >
            {[
              {
                label: "Studio",
                lines: ["340 Pine Street, Suite 1100", "San Francisco, CA 94104"],
              },
              { label: "Email", lines: ["studio@mercer.co"] },
              { label: "Phone", lines: ["+1 (415) 555-0180"] },
              { label: "Hours", lines: ["Monday – Friday", "9:00 am – 6:00 pm PST"] },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-outfit text-[0.56rem] tracking-[0.32em] uppercase text-stone/60 mb-3">
                  {item.label}
                </p>
                {item.lines.map((line, i) => (
                  <p key={i} className="font-outfit text-[0.86rem] text-charcoal leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
