import { ArrowUpRight } from "lucide-react";
import { useScroll } from "../../hook/useScroll.hook";

export function BtnViewProject() {
  const { scrollToSection } = useScroll();
  return (
    <button
      onClick={() => scrollToSection("projects")}
      className="group px-8 py-4 bg-linear-to-r from-pink-500 to-purple-600 rounded-full font-bold hover:shadow-2xl hover:shadow-pink-500/50 transition-all flex items-center gap-2 cursor-pointer"
    >
      Ver mi trabajo
      <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
    </button>
  );
}
