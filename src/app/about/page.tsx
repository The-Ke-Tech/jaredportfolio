import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";

export const metadata = { title: "About | Your Name" };

export default function AboutPage() {
  return (
    <main>
      <About />
      <Skills />
    </main>
  );
}