"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const dotX = useSpring(mouseX, { damping: 30, stiffness: 800 });
  const dotY = useSpring(mouseY, { damping: 30, stiffness: 800 });
  const ringX = useSpring(mouseX, { damping: 22, stiffness: 180 });
  const ringY = useSpring(mouseY, { damping: 22, stiffness: 180 });

  useEffect(() => {
    // Don't render on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      const el = e.target as Element;
      setHovering(!!el.closest("a, button, [data-cursor-hover]"));
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 z-[10000] pointer-events-none mix-blend-difference"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%", opacity: visible ? 1 : 0 }}
      >
        <motion.div
          animate={{ width: clicking ? 4 : 5, height: clicking ? 4 : 5 }}
          transition={{ type: "spring", damping: 20, stiffness: 500 }}
          className="rounded-full bg-white"
        />
      </motion.div>

      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 z-[10000] pointer-events-none"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%", opacity: visible ? 1 : 0 }}
      >
        <motion.div
          animate={{
            width: hovering ? 52 : clicking ? 26 : 34,
            height: hovering ? 52 : clicking ? 26 : 34,
            borderColor: hovering ? "rgba(184,148,98,0.55)" : "rgba(184,148,98,0.28)",
          }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="rounded-full border"
        />
      </motion.div>
    </>
  );
}
