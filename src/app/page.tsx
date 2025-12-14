import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { Outro } from "@/components/sections/Outro";
import { ScrollHero } from "@/components/sections/ScrollHero";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <ScrollHero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Outro />
    </div>
  );
}
