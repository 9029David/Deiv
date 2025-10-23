import { BtnNav } from "../components/btn/BtnNav.component";
import { sections } from "../data/sections";
import { Logo } from "../components/Logo.component";

export function Nav() {
  return (
    <nav className="fixed top-0 w-full bg-neutral-950/60 backdrop-blur-xl z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Logo/>
        <div className="hidden md:flex gap-8">
          {sections.map((section, index) => (
            <BtnNav key={index} section={section} />
          ))}
        </div>
      </div>
    </nav>
  );
}
