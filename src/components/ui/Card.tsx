"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Card({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ y: -8, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "rounded-xl border border-indigo-300/70 bg-gradient-to-br from-indigo-200/70 to-fuchsia-200/70 p-5 shadow-md backdrop-blur-md transition-colors hover:border-fuchsia-400 hover:shadow-2xl hover:shadow-fuchsia-500/20 dark:border-slate-800 dark:from-slate-900 dark:to-slate-900 dark:hover:border-indigo-500/50 dark:hover:shadow-indigo-500/10",
        className
      )}
    >
      {children}
    </motion.div>
  );
}