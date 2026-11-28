import Container from "@/components/ui/Container";
import Year from "./Year";
import { socials, NAME } from "@/data/socials";

export default function Footer() {
  return (
    <footer className="border-t border-indigo-300/60 bg-indigo-300/30 py-8 backdrop-blur dark:border-slate-800 dark:bg-transparent">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-slate-700 dark:text-slate-500">
          &copy; <Year /> {NAME}. All rights reserved.
        </p>
        <div className="flex gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-800 transition hover:-translate-y-1 hover:scale-110 hover:text-fuchsia-700 dark:text-slate-300 dark:hover:text-indigo-400"
            >
              {s.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}