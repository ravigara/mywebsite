import SectionWrapper from "./SectionWrapper";
import ProjectCard from "./ProjectCard";
import { portfolioData } from "@/data/portfolio";

export default function Projects() {
  return (
    <SectionWrapper id="projects" className="bg-neutral-950/50">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-50 mb-4 tracking-tight flex items-center">
            Selected Projects
            <span className="h-[1px] flex-grow ml-8 bg-neutral-800"></span>
          </h2>
          <p className="text-neutral-500 max-w-2xl text-lg">
            A look into the systems and solutions I&apos;ve been building.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
