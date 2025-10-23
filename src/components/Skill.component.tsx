import type { Skill } from "../data/skills";

export function Skill({skill}: {skill: Skill }) {
  const Icon = skill.icon;
  return (
    <div
      className="group relative bg-linear-to-br from-white/5 to-white/2 border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-all duration-300"
    >
      <div
        className={`absolute inset-0 bg-linear-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-3xl`}
      />

      <div className="relative z-10">
        <div
          className={`w-14 h-14 bg-linear-to-br ${skill.color} rounded-2xl flex items-center justify-center mb-6`}
        >
          <Icon className="w-7 h-7 text-white" />
        </div>

        <h3 className="text-2xl font-bold mb-3">{skill.title}</h3>

        <p className="text-neutral-400 leading-relaxed">{skill.description}</p>
      </div>
    </div>
  );
}
