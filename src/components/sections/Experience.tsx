import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="bg-indigo-400/10 py-20 dark:bg-slate-900/40">
      <Container>
        <SectionHeading title="Experience" subtitle="Where I have worked" />
        <div className="space-y-6">
          {experience.map((e, i) => (
            <Card key={e.role + e.company} delay={i * 0.12}>
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-semibold">
                  {e.role} <span className="text-slate-600">@ {e.company}</span>
                </h3>
                <span className="text-sm text-slate-600">{e.period}</span>
              </div>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-800 dark:text-slate-400">
                {e.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}