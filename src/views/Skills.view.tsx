import { Skill } from "../components/Skill.component";
import { skills } from "../data/skills";

export function Skills() {
  return (
    <section id="skills" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-pink-500/5 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-20 text-center">
          <span className="text-pink-500 font-bold text-sm tracking-wider uppercase">
            Especialización
          </span>
          <h2 className="text-5xl md:text-6xl font-black mt-4">
            Más que código, es{" "}
            <span className="bg-linear-to-r from-yellow-400 to-orange-600 bg-clip-text text-transparent">
              Craftsmanship
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <Skill key={index} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
