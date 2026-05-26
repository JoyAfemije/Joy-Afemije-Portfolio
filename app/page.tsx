import { About }    from "@/components/main/about";
import { Contact }   from "@/components/main/contact";
import { Hero }      from "@/components/main/hero";
import { Projects }  from "@/components/main/projects";
import { Reviews }   from "@/components/main/reviews";
import { Skills }    from "@/components/main/skills";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Reviews />
        <Contact />
      </div>
    </main>
  );
}
