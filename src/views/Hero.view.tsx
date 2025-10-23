
import { BtnViewProject } from "../components/btn/BtnProject.component";
import { HeroSubtitle } from "../components/hero/HeroSubtitle.component";
import { HeroTitle } from "../components/hero/HeroTitle.component";
import { Networks } from "../components/Networks.component";

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-linear-to-br from-orange-500/20 via-pink-500/20 to-purple-600/20 blur-3xl" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="mt-24"/>
  
        <HeroTitle/>
        <HeroSubtitle/>

        <div className="flex flex-wrap gap-4 items-center">
          <BtnViewProject />
          <Networks section="hero"/>
        </div>
      </div>
    </section>
  );
}
