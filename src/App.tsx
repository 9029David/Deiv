import { Footer } from "./views/Footer.view";
import { Contact } from "./views/Contact.view";
import { Skills } from "./views/Skills.view";
import { Projects } from "./views/Projects.view";
import { About } from "./views/About.view";
import { Hero } from "./views/Hero.view";
import { Nav } from "./views/Nav.view";

function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Nav/>
      <Hero/>
      <About/>
      <Projects/>
      <Skills/>
      <Contact/>
      <Footer/>
    </div>
  );
}

export default App;
