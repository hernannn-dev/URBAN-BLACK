
import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const enlaces = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Colecciones", ruta: "/#colecciones" },
  { nombre: "Hombre", ruta: "/hombre" },
  { nombre: "Mujer", ruta: "/mujer" },
  { nombre: "Accesorios", ruta: "/accesorios" },
];

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navegar = (ruta) => {
    setMenuAbierto(false);

    if (ruta.startsWith("/#")) {
      const id = ruta.split("#")[1];

      if (location.pathname === "/") {
        // Si estamos en Inicio, desplazarnos a la sección.
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        // Si estamos en otra página, regresar a Inicio.
        navigate(ruta);
      }

      return;
    }

    navigate(ruta);

    if (location.pathname === ruta && !location.hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

        <Link
          to="/"
          className="text-xl font-black tracking-[0.25em] text-white"
          onClick={() => setMenuAbierto(false)}
        >
          URBAN<span className="text-zinc-500">BLACK</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {enlaces.map((enlace) => (
            <button
              key={enlace.nombre}
              type="button"
              onClick={() => navegar(enlace.ruta)}
              className={`text-xs font-medium uppercase tracking-[0.15em] transition ${
                location.pathname === enlace.ruta
                  ? "text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {enlace.nombre}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => navegar("/#colecciones")}
          className="hidden items-center gap-2 border border-white/30 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-white hover:text-black md:flex"
        >
          Explorar
          <ArrowUpRight size={16} />
        </button>

        <button
          type="button"
          className="text-white lg:hidden"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
        >
          {menuAbierto ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {menuAbierto && (
        <div className="border-t border-white/10 bg-black/95 px-6 py-8 lg:hidden">
          <div className="flex flex-col gap-6">
            {enlaces.map((enlace) => (
              <button
                key={enlace.nombre}
                type="button"
                onClick={() => navegar(enlace.ruta)}
                className="text-left text-sm uppercase tracking-widest text-zinc-300 transition hover:text-white"
              >
                {enlace.nombre}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
