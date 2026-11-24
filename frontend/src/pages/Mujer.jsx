
import { ArrowUpRight } from "lucide-react";

import ProductCatalog from "../components/catalogo/ProductCatalog";


const productosMujer = [
  {
    id: 1,
    codigo: "UB-W001",
    nombre: "NOIR OVERSIZED",
    categoria: "CAMISETAS",
    imagen: "/images/women-shirt.jpg",
    descripcion: "Camiseta oversized de estética minimalista.",
    detalles: "Diseño contemporáneo, silueta amplia y estilo urbano.",
  },
  {
    id: 2,
    codigo: "UB-W002",
    nombre: "PHANTOM JACKET",
    categoria: "CHAQUETAS",
    imagen: "/images/women-jacket.jpg",
    descripcion: "Chaqueta femenina inspirada en el techwear.",
    detalles: "Diseño estructurado y acabados modernos.",
  },
  {
    id: 3,
    codigo: "UB-W003",
    nombre: "ECLIPSE CARGO",
    categoria: "PANTALONES",
    imagen: "/images/women-cargo.jpg",
    descripcion: "Pantalón cargo de estilo urbano femenino.",
    detalles: "Silueta moderna con bolsillos utilitarios.",
  },
];

export default function Mujer() {
  return (
    <main className="min-h-screen bg-[#050505] pt-32 text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-zinc-500">
          URBAN BLACK / COLLECTION 002
        </p>

        <h1 className="text-6xl font-black uppercase tracking-[-0.06em] md:text-8xl">
          WOMEN'S
          <br />
          <span className="text-zinc-600">COLLECTION.</span>
        </h1>

        <p className="mt-8 max-w-lg text-sm leading-7 text-zinc-400">
          Una nueva expresión del streetwear femenino.
          Diseños modernos que combinan estilo, actitud y una
          visión futurista de la moda urbana.
        </p>

        <a
          href="#productos-mujer"
          className="mt-10 inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-xs uppercase tracking-widest transition hover:bg-white hover:text-black"
        >
          Explorar prendas
          <ArrowUpRight size={18} />
        </a>
      </section>

      
    <div id="productos-mujer" className="scroll-mt-20">
      <ProductCatalog
        productos={productosMujer}
        titulo="WOMEN'S ESSENTIALS"
      />
    </div>

    </main>
  );
}
