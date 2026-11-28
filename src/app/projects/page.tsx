import Projects from "@/components/sections/Projects";

export const metadata = { title: "Projects | Your Name" };

export default function ProjectsPage() {
  return (
    <main>
      <Projects showAll />
    </main>
  );
}