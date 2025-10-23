import { ProjectsMap } from "../components/projects/Projects.component";
import { ProjectTitle } from "../components/projects/ProjectTitle.component";

export function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <ProjectTitle/>
        <ProjectsMap/>
      </div>
    </section>
  );
}
