import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="py-16">
      <Container className="max-w-3xl">
        <Link href="/projects" className="text-sm text-indigo-600 hover:underline">
          &larr; All projects
        </Link>
        <h1 className="mt-4 text-4xl font-bold">{project.title}</h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
        <p className="mt-8 leading-relaxed text-slate-700 dark:text-slate-300">{project.details}</p>
        <div className="mt-8 flex gap-3">
          {project.github && <Button href={project.github}>Source code</Button>}
          {project.live && (
            <Button href={project.live} variant="outline">
              Live demo
            </Button>
          )}
        </div>
      </Container>
    </main>
  );
}