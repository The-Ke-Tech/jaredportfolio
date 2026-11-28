import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import { education } from "@/data/education";

export default function Education() {
  return (
    <section id="education" className="py-20">
      <Container>
        <SectionHeading title="Education" subtitle="My academic background" />
        <div className="space-y-6">
          {education.map((e, i) => (
            <Card key={e.degree} delay={i * 0.12}>
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-semibold">{e.degree}</h3>
                <span className="text-sm text-slate-600">{e.period}</span>
              </div>
              <p className="text-slate-800 dark:text-slate-300">{e.school}</p>
              {e.details && <p className="mt-2 text-sm text-slate-700 dark:text-slate-500">{e.details}</p>}
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}