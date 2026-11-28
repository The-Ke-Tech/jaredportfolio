import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <section id="about" className="py-20">
      <Container>
        <SectionHeading title="About Me" subtitle="A little about who I am" />
        <div className="max-w-3xl space-y-4 text-slate-800 dark:text-slate-300">
          <Reveal>
            <p>
              I&apos;m an Information Technology graduate student passionate about building useful software.
              I enjoy turning ideas into clean, fast and accessible web applications.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p>
              Outside of coursework I work on personal projects, learn new tools, and explore how technology
              can solve real problems in my community.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}