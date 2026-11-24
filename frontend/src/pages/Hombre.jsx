
import { ArrowUpRight } from "lucide-react";


import ProductCatalog from "../components/catalogo/ProductCatalog";


const productosHombre = [
  {
    id: 1,
    codigo: "UB-M001",
    nombre: "SHADOW JACKET",
    categoria: "CHAQUETAS",
    imagen: "/images/product-jacket.jpg",
    descripcion: "Chaqueta urbana de inspiración futurista.",
    detalles: "Silueta técnica, diseño contemporáneo y acabados oscuros.",
  },
  {
    id: 2,
    codigo: "UB-M002",
    nombre: "VOID HOODIE",
    categoria: "BUZOS",
    imagen: "/images/product-hoodie.jpg",
    descripcion: "Buzo oversized de estilo urbano.",
    detalles: "Corte amplio, estética minimalista y estilo streetwear.",
  },
  {
    id: 3,
    codigo: "UB-M003",
    nombre: "NIGHT CARGO",
    categoria: "PANTALONES",
    imagen: "/images/product-cargo.jpg",
    descripcion: "Pantalón cargo de inspiración techwear.",
    detalles: "Bolsillos utilitarios y silueta moderna.",
  },
];


export default function Hombre() {
  return (
    <main className="min-h-screen bg-[#050505] pt-32 text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-zinc-500">
          URBAN BLACK / COLLECTION 001
        </p>

        <h1 className="text-6xl font-black uppercase tracking-[-0.06em] md:text-8xl">
          MEN'S
          <br />
          <span className="text-zinc-600">COLLECTION.</span>
        </h1>

        <p className="mt-8 max-w-lg text-sm leading-7 text-zinc-400">
          Una nueva visión del streetwear masculino.
          Diseños contemporáneos inspirados en el futuro.
        </p>

        <a
          href="#productos-hombre"
          className="mt-10 inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-xs uppercase tracking-widest transition hover:bg-white hover:text-black"
        >
          Explorar prendas
          <ArrowUpRight size={18} />
        </a>
      </section>

      
    <div id="productos-hombre" className="scroll-mt-20">
      <ProductCatalog
        productos={productosHombre}
        titulo="MEN'S ESSENTIALS"
      />
    </div>

    </main>
  );
}
