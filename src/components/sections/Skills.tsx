import {
  Brain,
  HardDrive,
  Headset,
  Cloud,
  Code,
  Cpu,
  Database,
  Layers,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  Users,
  Wrench,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/ui/Reveal";
import { skills } from "@/data/skills";
import type { SkillCategory } from "@/types";

const categories: { name: SkillCategory; icon: React.ReactNode }[] = [
  { name: "Programming Languages", icon: <Terminal size={20} /> },
  { name: "Frontend", icon: <Layers size={20} /> },
  { name: "Backend", icon: <Server size={20} /> },
  { name: "Databases", icon: <Database size={20} /> },
  { name: "Hardware & Repair", icon: <HardDrive size={20} /> },
  { name: "Technical Support", icon: <Headset size={20} /> },
  { name: "Networking", icon: <Network size={20} /> },
  { name: "Cybersecurity", icon: <ShieldCheck size={20} /> },
  { name: "Cloud & DevOps", icon: <Cloud size={20} /> },
  { name: "Operating Systems", icon: <Cpu size={20} /> },
  { name: "Tools & Workflow", icon: <Wrench size={20} /> },
  { name: "Soft Skills", icon: <Users size={20} /> },
];

const highlights = [
  { icon: <Code size={18} />, label: "Software Development" },
  { icon: <Network size={18} />, label: "Networking" },
  { icon: <HardDrive size={18} />, label: "Hardware & Support" },
  { icon: <ShieldCheck size={18} />, label: "Security" },
  { icon: <Brain size={18} />, label: "Problem Solving" },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-indigo-400/10 py-20 dark:bg-slate-900/40">
      <Container>
        <SectionHeading
          title="Skills"
          subtitle="A broad IT foundation across development, infrastructure and security"
        />

        <Reveal className="mb-10 flex flex-wrap gap-3">
          {highlights.map((h) => (
            <span
              key={h.label}
              className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/60 bg-fuchsia-300/30 px-4 py-1.5 text-sm font-medium text-fuchsia-900 transition duration-200 hover:-translate-y-1 hover:scale-105 hover:bg-fuchsia-600 hover:text-white dark:border-indigo-500/40 dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-600 dark:hover:text-white"
            >
              {h.icon} {h.label}
            </span>
          ))}
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => {
            const list = skills.filter((s) => s.category === cat.name);
            return (
              <Card key={cat.name} delay={(i % 3) * 0.12} className="h-full">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-fuchsia-600 text-white shadow">
                      {cat.icon}
                    </span>
                    <h3 className="font-semibold">{cat.name}</h3>
                  </div>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {list.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {list.map((s) => (
                    <Badge key={s.name}>{s.name}</Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}