import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../data/projects";

export function Project({ project, index }: { project: Project, index: number }) {
  return (
    <div
      className="group relative bg-linear-to-br from-white/5 to-white/2 border border-white/10 rounded-3xl p-8 md:p-12 hover:border-white/20 transition-all duration-500 overflow-hidden"
    >
      <div
        className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
      />

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6">
          <div>
            <div className="text-sm font-bold text-pink-400 mb-2">
              0{index + 1}
            </div>
            <h3 className="text-3xl md:text-4xl font-black mb-3 group-hover:bg-linear-to-r group-hover:from-white group-hover:to-neutral-400 group-hover:bg-clip-text group-hover:text-transparent transition-all">
              {project.title}
            </h3>
            <p className="text-neutral-400 text-lg leading-relaxed max-w-2xl">
              {project.description}
            </p>
          </div>

          <a
            href={project.href}
            target="_blank"
            className="shrink-0 w-16 h-16 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full flex items-center justify-center group-hover:border-pink-500/50 transition-all"
          >
            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.tech.map((tech, i) => (
            <span
              key={i}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
