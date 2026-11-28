"use client";
import { motion } from "framer-motion";

const blobs = [
  { c: "bg-indigo-500/40", s: "h-96 w-96", p: "top-10 -left-20", x: [0, 120, 0], y: [0, 80, 0], d: 18 },
  { c: "bg-fuchsia-500/40", s: "h-[28rem] w-[28rem]", p: "top-1/3 -right-32", x: [0, -140, 0], y: [0, 100, 0], d: 22 },
  { c: "bg-cyan-400/40", s: "h-80 w-80", p: "bottom-0 left-1/4", x: [0, 100, 0], y: [0, -90, 0], d: 20 },
];

export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden dark:hidden" aria-hidden>
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${b.c} ${b.s} ${b.p}`}
          animate={{ x: b.x, y: b.y, scale: [1, 1.15, 1] }}
          transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}