import { Mail, ArrowUpRight } from "lucide-react";

export function BtnEmail() {
  const handleEmailClick = () => {
    window.open(
      "https://mail.google.com/mail/?view=cm&fs=1&to=davidalejandroalvarez2000@gmail.com&su=Propuesta&body=Hola, quiero contactarte...",
      "_blank"
    );
  };
  return (
    <button
      onClick={handleEmailClick}
      className="group px-10 py-5 bg-linear-to-r from-pink-500 to-purple-600 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-pink-500/50 transition-all flex items-center gap-3 cursor-pointer"
    >
      <Mail className="w-5 h-5" />
      Contactar
      <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
    </button>
  );
}
