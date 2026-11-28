"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Container from "@/components/ui/Container";
import ThemeToggle from "./ThemeToggle";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { cn } from "@/lib/utils";
import { NAME } from "@/data/socials";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
const ids = links.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(ids);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 border-b border-indigo-300/60 bg-indigo-200/60 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/80"
    >
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-bold transition hover:scale-105">
          <span className="text-shimmer">{NAME}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l, i) => (
            <motion.div
              key={l.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.07 }}
            >
              <Link
                href={`/#${l.id}`}
                className={cn(
                  "relative text-sm transition hover:-translate-y-0.5 hover:text-fuchsia-700 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-fuchsia-600 after:transition-all hover:after:w-full dark:hover:text-indigo-400",
                  active === l.id
                    ? "font-semibold text-fuchsia-700 after:w-full dark:text-indigo-400"
                    : "text-slate-800 dark:text-slate-300"
                )}
              >
                {l.label}
              </Link>
            </motion.div>
          ))}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <motion.button whileTap={{ scale: 0.85, rotate: 90 }} aria-label="Menu" onClick={() => setOpen(!open)} className="p-2">
            {open ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </div>
      </Container>

      {open && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="overflow-hidden border-t border-indigo-300/60 bg-indigo-200/90 backdrop-blur-lg md:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <Container className="flex flex-col py-3">
            {links.map((l) => (
              <Link
                key={l.id}
                href={`/#${l.id}`}
                onClick={() => setOpen(false)}
                className="py-2 text-slate-800 transition hover:translate-x-2 hover:text-fuchsia-700 dark:text-slate-200"
              >
                {l.label}
              </Link>
            ))}
          </Container>
        </motion.nav>
      )}
    </motion.header>
  );
}