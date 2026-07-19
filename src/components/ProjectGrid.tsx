import { projects } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";

export function ProjectGrid() {
  return (
    <section
      id="projetos"
      aria-label="Projetos"
      className="w-full flex-1 pt-8 animate-fade-up animate-delay-2 md:pt-24"
    >
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
