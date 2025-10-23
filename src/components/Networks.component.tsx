import { redes } from "../data/redes";

export function Networks({ section }: { section: "hero" | "footer" }) {
  return (
    <div className="flex gap-3">
      {redes.map(({ href, icon }, index) => (
        <a
          key={index}
          href={href}
          target="_blank"
          className={`${
            section === "hero"
              ? "p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all hover:border-pink-500/50"
              : "text-neutral-500 hover:text-pink-400 transition-colors"
          }`}
        >
          {icon}
        </a>
      ))}
    </div>
  );
}
