"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  external?: boolean;
  download?: string;
};

export default function Button({ href, children, variant = "primary", className, external, download }: Props) {
  const styles = cn(
    "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200",
    variant === "primary"
      ? "bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white shadow-md hover:shadow-xl hover:shadow-fuchsia-500/40"
      : "border border-indigo-500/60 bg-indigo-300/40 text-indigo-900 hover:bg-indigo-600 hover:text-white dark:border-slate-700 dark:bg-transparent dark:text-slate-100 dark:hover:bg-slate-800",
    className
  );
  const isExternal = external || href.startsWith("http") || href.startsWith("mailto:");

  return (
    <motion.span
      className="inline-block"
      whileHover={{ scale: 1.08, y: -4 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
    >
      {download ? (
        <a href={href} download={download} className={styles}>{children}</a>
      ) : isExternal ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>{children}</a>
      ) : (
        <Link href={href} className={styles}>{children}</Link>
      )}
    </motion.span>
  );
}