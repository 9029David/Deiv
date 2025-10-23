import { Sparkles } from "lucide-react";

export function Logo() {
  return (
    <a href="/" aria-label="Inicio - Deiv" title="Inicio - Deiv">
      <div className="flex items-center gap-2 font-bold text-xl">
        <div className="w-8 h-8 bg-linear-to-br from-orange-400 via-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <span className="bg-linear-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          Deiv
        </span>
      </div>
    </a>
  );
}
