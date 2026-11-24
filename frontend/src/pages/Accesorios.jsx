
import { ArrowUpRight } from "lucide-react";

import ProductCatalog from "../components/catalogo/ProductCatalog";


const productosAccesorios = [
  {
    id: 1,
    codigo: "UB-A001",
    nombre: "TACTICAL CROSSBODY",
    categoria: "BOLSOS",
    imagen: "/images/accessory-bag.jpg",
    descripcion: "Bolso cruzado de inspiración techwear.",
    detalles: "Diseño compacto, correas ajustables y estética urbana.",
  },
  {
    id: 2,
    codigo: "UB-A002",
    nombre: "SHADOW CAP",
    categoria: "GORRAS",
    imagen: "/images/accessory-cap.jpg",
    descripcion: "Gorra negra de estilo minimalista.",
    detalles: "Diseño contemporáneo con acabados discretos.",
  },
  {
    id: 3,
    codigo: "UB-A003",
    nombre: "UTILITY BACKPACK",
    categoria: "MOCHILAS",
    imagen: "/images/accessory-backpack.jpg",
    descripcion: "Mochila urbana de inspiración futurista.",
    detalles: "Compartimentos funcionales y diseño técnico.",
  },
];

export default function Accesorios() {
  return (
    <main className="min-h-screen bg-[#050505] pt-32 text-white">
      {/* Encabezado de la colección */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-zinc-500">
          URBAN BLACK / COLLECTION 003
        </p>

        <h1 className="text-6xl font-black uppercase tracking-[-0.06em] md:text-8xl">
          FUTURE
          <br />
          <span className="text-zinc-600">ACCESSORIES.</span>
        </h1>

        <p className="mt-8 max-w-lg text-sm leading-7 text-zinc-400">
          Los detalles definen el futuro. Descubre accesorios
          diseñados para complementar una nueva generación
          de estilo urbano.
        </p>

        <a
          href="#productos-accesorios"
          className="mt-10 inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-xs uppercase tracking-widest transition hover:bg-white hover:text-black"
        >
          Explorar accesorios
          <ArrowUpRight size={18} />
        </a>
      </section>

      {/* Sección de productos */}
      
    <div id="productos-accesorios" className="scroll-mt-20">
      <ProductCatalog
        productos={productosAccesorios}
        titulo="FUTURE ACCESSORIES"
      />
    </div>

    </main>
  );
}
