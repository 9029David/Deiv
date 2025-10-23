import { Logo } from "../components/Logo.component";
import { Networks } from "../components/Networks.component";

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo/>
          <div className="text-neutral-500 text-sm">
            © 2025 Diseñado y desarrollado con pasión
          </div>

          <Networks section="footer"/>
        </div>
      </div>
    </footer>
  );
}
