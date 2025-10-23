import { techStack } from "../data/techStack";

export function StackFavorite() {
  return (
    <div className="bg-linear-to-br from-orange-500/10 via-pink-500/10 to-purple-600/10 border border-white/10 rounded-3xl p-8">
      <h3 className="text-xl font-bold mb-6 text-pink-400">
        Mi stack favorito
      </h3>
      <div className="flex flex-wrap gap-2">
        {techStack.map((tech, i) => (
          <span
            key={i}
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm hover:bg-white/10 hover:border-pink-500/50 transition-all cursor-default"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
