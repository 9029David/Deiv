import { Sparkles } from "lucide-react";

export function ContactTitle() {
  return (
    <>
      <div className="mb-8">
        <Sparkles className="w-16 h-16 mx-auto mb-6 text-pink-500" />
      </div>

      <h2 className="text-6xl md:text-7xl font-black mb-6">
        <span className="bg-linear-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          Construyamos
        </span>
        <br />
        algo asombroso
      </h2>

      <p className="text-xl text-neutral-400 mb-12 max-w-2xl mx-auto">
        Disponible para proyectos freelance, colaboraciones y oportunidades
        full-time. Si tienes una idea audaz, hablemos.
      </p>
    </>
  );
}
