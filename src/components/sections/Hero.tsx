"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { NAME } from "@/data/socials";

const highlights = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"];
const roles = ["IT Graduate Student", "Full-Stack Developer", "Problem Solver", "Lifelong Learner"];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.14 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % roles.length), 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="flex min-h-[85vh] items-center py-12">
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="order-2 text-center md:order-1 md:text-left"
          >
            <motion.p variants={item} className="mb-3 font-medium text-fuchsia-700 dark:text-indigo-400">
              Hello, I&apos;m
            </motion.p>
            <motion.h1 variants={item} className="text-shimmer text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {NAME}
            </motion.h1>
            <motion.div variants={item} className="mt-3 h-9 overflow-hidden text-xl text-slate-800 sm:text-2xl dark:text-slate-300">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[i]}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -30, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="block"
                >
                  {roles[i]}
                </motion.span>
              </AnimatePresence>
            </motion.div>
            <motion.p variants={item} className="mt-5 text-base text-slate-800 sm:text-lg dark:text-slate-400">
             I am an Information Technology graduate with a strong foundation in software engineering, system administration, and cybersecurity. I build modern, responsive, and accessible web and mobile applications—turning complex ideas into clean, fast, and reliable products. Currently open to internships, graduate roles, and technical collaborations."
            </motion.p>
            <motion.div variants={item} className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
              {highlights.map((h) => (
                <Badge key={h}>{h}</Badge>
              ))}
            </motion.div>
            <motion.div variants={item} className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <Button href="/#projects">
                View Projects <ArrowRight size={16} />
              </Button>
              <Button href="/resume.pdf" download="JARED KUSIMBA-CV.pdf" variant="outline">
                <Download size={16} /> Resume
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="order-1 flex justify-center md:order-2 md:justify-end"
          >
            <div className="relative animate-float">
              <div className="absolute -inset-4 animate-pulse rounded-full bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-cyan-400 opacity-60 blur-2xl" />
              <div className="animate-spin-slow absolute -inset-1.5 rounded-full bg-[conic-gradient(from_0deg,#6366f1,#d946ef,#22d3ee,#6366f1)]" />
              <div className="relative h-60 w-60 overflow-hidden rounded-full border-4 border-indigo-300 shadow-xl sm:h-72 sm:w-72 lg:h-96 lg:w-96 dark:border-slate-900">
                <Image
                  src="/images/jk.jpg"
                  alt={`Portrait of ${NAME}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 288px, 240px"
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}