import { AboutText } from "../components/about/AboutText.component";
import { AboutTitle } from "../components/about/AboutTitle.component";
import { StackFavorite } from "../components/StackFavorite.component";

export function About() {
  return (
    <section id="about" className="py-32 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <AboutTitle/>

        <div className="grid md:grid-cols-2 gap-8">
          <AboutText/>
          <StackFavorite/>
        </div>
      </div>
    </section>
  );
}
