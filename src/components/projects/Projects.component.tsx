import { projects } from "../../data/projects";
import { Project } from "./Project.component";

export function ProjectsMap() {
  return (
    <div className="space-y-8">
      {projects.map((project, index) => (
        <Project key={index} project={project} index={index} />
      ))}
    </div>
  );
}
