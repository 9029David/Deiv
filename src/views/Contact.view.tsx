import { BtnEmail } from "../components/btn/BtnEmail.component";
import { BtnDowloadCV } from "../components/btn/BtnDowloadCV.component";
import { ContactTitle } from "../components/contact/ContactTitle.component";

export function Contact() {
  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-orange-500/20 via-pink-500/20 to-purple-600/20 blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <ContactTitle/>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <BtnEmail/>
          <BtnDowloadCV/>
        </div>
      </div>
    </section>
  );
}
