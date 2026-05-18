"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ease = [0.76, 0, 0.24, 1] as const;

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("loading");
    const duration = 2200;
    const startTime = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2.5);
      setCount(Math.floor(eased * 100));

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            document.documentElement.classList.remove("loading");
            setGone(true);
            onComplete();
          }, 1100);
        }, 350);
      }
    };

    requestAnimationFrame(tick);
    return () => document.documentElement.classList.remove("loading");
  }, [onComplete]);

  if (gone) return null;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-auto">
      {/* Top half */}
      <motion.div
        animate={exiting ? { y: "-100%" } : { y: "0%" }}
        transition={exiting ? { duration: 1.0, ease } : { duration: 0 }}
        className="absolute inset-x-0 top-0 h-[50.5%] bg-[#1a1816] flex flex-col items-center justify-end pb-5"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: "easeOut" }}
          className="text-center"
        >
          <p className="font-cormorant text-[2.4rem] tracking-[0.55em] uppercase text-[#f7f4ef]">
            Mercer
          </p>
          <p className="font-outfit text-[0.55rem] tracking-[0.4em] uppercase text-[#b89462] mt-1">
            Interior Design
          </p>
        </motion.div>
      </motion.div>

      {/* Hairline divider */}
      <div className="absolute inset-x-0 top-1/2 h-px bg-[#f7f4ef]/8 z-10" />

      {/* Bottom half */}
      <motion.div
        animate={exiting ? { y: "100%" } : { y: "0%" }}
        transition={exiting ? { duration: 1.0, ease } : { duration: 0 }}
        className="absolute inset-x-0 bottom-0 h-[50.5%] bg-[#1a1816] flex flex-col items-center justify-start pt-5"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex items-center gap-5"
        >
          <div className="relative w-52 h-px bg-[#f7f4ef]/12">
            <div
              className="absolute top-0 left-0 h-full bg-[#b89462] transition-all duration-100"
              style={{ width: `${count}%` }}
            />
          </div>
          <span className="font-outfit text-[0.6rem] tracking-[0.22em] text-[#f7f4ef]/30 tabular-nums w-7">
            {count}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
