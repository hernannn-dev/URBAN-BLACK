
import { Link } from "react-router-dom";
import { ArrowUpRight, Camera, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 lg:px-10">
        <div className="grid gap-12 border-b border-white/10 pb-16 md:grid-cols-3">
          <div>
            <h2 className="text-3xl font-black tracking-[-0.05em]">
              URBAN<span className="text-zinc-500">BLACK.</span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-zinc-400">
              Una nueva visión del streetwear.
              Diseños contemporáneos inspirados en el futuro.
              Sin reglas. Sin límites.
            </p>
          </div>

          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.25em]">
              Explorar
            </h3>

            <div className="flex flex-col gap-4 text-sm text-zinc-400">
              <Link to="/" className="transition hover:text-white">
                Inicio
              </Link>
              <Link to="/hombre" className="transition hover:text-white">
                Hombre
              </Link>
              <Link to="/mujer" className="transition hover:text-white">
                Mujer
              </Link>
              <Link to="/accesorios" className="transition hover:text-white">
                Accesorios
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.25em]">
              Conecta con nosotros
            </h3>

            <p className="mb-6 text-sm leading-7 text-zinc-400">
              Descubre nuestras colecciones y mantente al tanto
              de las novedades de URBAN BLACK.
            </p>

            <div className="flex items-center gap-4">
              <span
                aria-label="Instagram próximamente"
                title="Instagram próximamente"
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-zinc-500"
              >
                <Camera size={19} />
              </span>

              <span
                aria-label="Correo próximamente"
                title="Correo próximamente"
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-zinc-500"
              >
                <Mail size={19} />
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 pt-8 text-[11px] uppercase tracking-[0.2em] text-zinc-500 md:flex-row">
          <p>© {new Date().getFullYear()} URBAN BLACK. Todos los derechos reservados.</p>

          <p className="flex items-center gap-2">
            NO RULES. NO LIMITS.
            <ArrowUpRight size={15} />
          </p>
        </div>
      </div>
    </footer>
  );
}
