import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { projects } from "@/data/projects";

export default function Projects({ showAll = false }: { showAll?: boolean }) {
  const list = showAll ? projects : projects.slice(0, 3);
  return (
    <section id="projects" className="py-20">
      <Container>
        <SectionHeading title="Projects" subtitle="Some things I have built" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Card key={p.slug} delay={i * 0.12} className="flex flex-col">
              <div className="mb-4 flex h-40 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-cyan-500 bg-[length:200%_200%] text-lg font-semibold text-white transition-transform duration-300 hover:scale-[1.04]">
                {p.title}
              </div>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-800 dark:text-slate-400">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
              {/* <Link
                href={`/projects/${p.slug}`}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-fuchsia-700 transition-all hover:gap-3 hover:underline dark:text-indigo-400"
              >
                Case study <ArrowRight size={14} />
              </Link> */}
            </Card>
          ))}
        </div>
        {!showAll && (
          <div className="mt-8">
            <Link href="/projects" className="inline-block font-medium text-fuchsia-700 transition hover:translate-x-2 hover:underline dark:text-indigo-400">
              See all projects &rarr;
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}