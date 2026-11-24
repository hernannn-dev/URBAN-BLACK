
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X, ScanLine } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Datos temporales: luego vendrán de Laravel y MySQL.
const productos = [
  {
    id: 1,
    codigo: "UB-001",
    nombre: "SHADOW JACKET",
    categoria: "HOMBRE / OUTERWEAR",
    imagen: "/images/product-jacket.jpg",
    descripcion: "Chaqueta urbana de inspiración futurista.",
    detalles: "Silueta técnica, diseño contemporáneo y acabados oscuros.",
  },
  {
    id: 2,
    codigo: "UB-002",
    nombre: "VOID HOODIE",
    categoria: "UNISEX / STREETWEAR",
    imagen: "/images/product-hoodie.jpg",
    descripcion: "Buzo oversized de estilo urbano.",
    detalles: "Corte amplio y estética minimalista.",
  },
  {
    id: 3,
    codigo: "UB-003",
    nombre: "NIGHT CARGO",
    categoria: "HOMBRE / PANTALONES",
    imagen: "/images/product-cargo.jpg",
    descripcion: "Pantalón cargo de inspiración techwear.",
    detalles: "Bolsillos utilitarios y silueta moderna.",
  },
];

// Cada tarjeta controla su propia profundidad sin interferir con el scroll.
function TarjetaProducto({ producto, onDetalles }) {
  const tarjetaRef = useRef(null);
  const imagenRef = useRef(null);
  const brilloRef = useRef(null);

  const mover = (event) => {
    if (event.pointerType === "touch") return;
    const tarjeta = tarjetaRef.current;
    const imagen = imagenRef.current;
    const brillo = brilloRef.current;
    if (!tarjeta || !imagen || !brillo) return;

    const rect = tarjeta.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(tarjeta, {
      rotateY: x * 11,
      rotateX: -y * 9,
      y: -7,
      duration: 0.55,
      ease: "power2.out",
      overwrite: "auto",
    });
    gsap.to(imagen, {
      x: -x * 22,
      y: -y * 18,
      scale: 1.10,
      duration: 0.65,
      ease: "power2.out",
      overwrite: "auto",
    });
    gsap.to(brillo, {
      xPercent: x * 75,
      yPercent: y * 85,
      opacity: 0.65,
      duration: 0.4,
      overwrite: "auto",
    });
  };

  const salir = () => {
    gsap.to(tarjetaRef.current, {
      rotateX: 0, rotateY: 0, y: 0,
      duration: 0.8, ease: "power3.out", overwrite: "auto",
    });
    gsap.to(imagenRef.current, {
      x: 0, y: 0, scale: 1,
      duration: 0.85, ease: "power3.out", overwrite: "auto",
    });
    gsap.to(brilloRef.current, {
      opacity: 0, xPercent: 0, yPercent: 0,
      duration: 0.55, overwrite: "auto",
    });
  };

  useEffect(() => {
    return () => {
      gsap.killTweensOf([tarjetaRef.current, imagenRef.current, brilloRef.current].filter(Boolean));
    };
  }, []);

  return (
    <div className="featured-reveal" style={{ perspective: "1100px" }}>
      <article
        ref={tarjetaRef}
        onPointerMove={mover}
        onPointerLeave={salir}
        className="group relative h-full border border-white/10 bg-[#101114] transition-[border-color,box-shadow] duration-500 hover:border-white/40 hover:shadow-[0_18px_55px_rgba(255,255,255,0.08)]"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <button
          type="button"
          onClick={() => onDetalles(producto)}
          aria-label={`Ver detalles de ${producto.nombre}`}
          className="relative block h-[430px] w-full cursor-pointer overflow-hidden bg-[#17181b] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          <img
            ref={imagenRef}
            src={producto.imagen}
            alt={producto.nombre}
            loading="lazy"
            className="absolute -inset-[6%] h-[112%] w-[112%] max-w-none object-cover"
            style={{ willChange: "transform" }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
          <div
            ref={brilloRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1/2 opacity-0"
            style={{ background: "radial-gradient(circle, rgba(210,235,255,0.18) 0%, transparent 42%)" }}
          />
          <span className="absolute left-6 top-6 border border-white/20 bg-black/30 px-3 py-2 text-[10px] tracking-[0.2em] text-white backdrop-blur-lg">
            {producto.codigo}
          </span>
          <div className="pointer-events-none absolute inset-0 border border-white/0 transition-colors duration-500 group-hover:border-white/20" />
        </button>

        <div className="relative p-6" style={{ transform: "translateZ(18px)" }}>
          <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            {producto.categoria}
          </p>
          <h3 className="text-2xl font-black uppercase tracking-[-0.04em]">
            {producto.nombre}
          </h3>
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="text-xs text-zinc-400">Explorar diseño</span>
            <button
              type="button"
              onClick={() => onDetalles(producto)}
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-white transition hover:text-zinc-300"
            >
              Ver detalles <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function FeaturedProducts() {
  const sectionRef = useRef(null);
  const modalFondoRef = useRef(null);
  const modalPanelRef = useRef(null);
  const modalScanRef = useRef(null);
  const cerrarRef = useRef(null);
  const [productoActivo, setProductoActivo] = useState(null);

  useEffect(() => {
    const seccion = sectionRef.current;
    if (!seccion) return;
    const elementos = seccion.querySelectorAll(".featured-reveal");
    // Animamos al entrar en pantalla, pero evitamos ocultar tarjetas si ScrollTrigger falla.
    const animacion = gsap.fromTo(
      elementos,
      { opacity: 0, y: 45 },
      {
        opacity: 1, y: 0, duration: 0.85, stagger: 0.12,
        ease: "power3.out", immediateRender: false,
        scrollTrigger: { trigger: seccion, start: "top 85%", once: true },
      }
    );
    return () => {
      animacion.scrollTrigger?.kill();
      animacion.kill();
      gsap.set(elementos, { clearProps: "opacity,transform" });
    };
  }, []);

  useEffect(() => {
    if (!productoActivo) return;
    const focoAnterior = document.activeElement;
    const cerrarConEscape = (event) => {
      if (event.key === "Escape") setProductoActivo(null);
    };
    document.addEventListener("keydown", cerrarConEscape);
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cerrarRef.current?.focus();

    const animacionFondo = gsap.fromTo(
      modalFondoRef.current, { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: "power2.out" }
    );
    const animacionPanel = gsap.fromTo(
      modalPanelRef.current, { opacity: 0, y: 35, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.48, ease: "power3.out" }
    );
    const animacionEscaner = gsap.fromTo(
      modalScanRef.current,
      { top: "0%", opacity: 0 },
      { top: "100%", opacity: 0.7, duration: 3.6, ease: "none", repeat: -1, repeatDelay: 1.2 }
    );

    return () => {
      animacionEscaner.kill();
      document.removeEventListener("keydown", cerrarConEscape);
      document.body.style.overflow = overflowAnterior;
      animacionFondo.kill();
      animacionPanel.kill();
      focoAnterior?.focus?.();
    };
  }, [productoActivo]);

  return (
    <>
      <section
        id="destacados"
        ref={sectionRef}
        className="relative overflow-hidden bg-[#050608] px-6 py-24 text-white lg:px-10 lg:py-32"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-white/[0.035] blur-[120px]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="featured-reveal mb-14 flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end">
            <div>
              <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-500">
                <ScanLine size={16} /> URBAN BLACK / SELECTED PIECES
              </p>
              <h2 className="text-5xl font-black uppercase leading-none tracking-[-0.06em] md:text-7xl">
                FEATURED<br /><span className="text-zinc-600">PIECES.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-7 text-zinc-400">
              Diseños que representan la nueva era del streetwear.
              Explora nuestra selección destacada.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {productos.map((producto) => (
              <TarjetaProducto
                key={producto.id}
                producto={producto}
                onDetalles={setProductoActivo}
              />
            ))}
          </div>
          <div className="featured-reveal mt-12 border-t border-white/10 pt-6">
            <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
              DESIGN FOR THE NEXT GENERATION — URBAN BLACK
            </p>
          </div>
        </div>
      </section>

      {productoActivo && (
        <div
          ref={modalFondoRef}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/90 px-3 py-6 backdrop-blur-2xl sm:px-6"
          onClick={() => setProductoActivo(null)}
        >
          <div
            ref={modalPanelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Detalles de ${productoActivo.nombre}`}
            className="relative my-auto grid w-full max-w-5xl overflow-hidden border border-cyan-100/25 bg-[#090b0f] text-white shadow-[0_0_90px_rgba(115,200,240,0.12)] md:grid-cols-[1fr_1fr]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Marco de esquinas y luz superior */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-cyan-200/80 to-transparent" />
            <span className="pointer-events-none absolute left-0 top-0 z-20 h-8 w-8 border-l-2 border-t-2 border-cyan-200/80" />
            <span className="pointer-events-none absolute bottom-0 right-0 z-20 h-8 w-8 border-b-2 border-r-2 border-cyan-200/80" />

            <button
              ref={cerrarRef}
              type="button"
              onClick={() => setProductoActivo(null)}
              aria-label="Cerrar detalles"
              className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center border border-white/25 bg-black/70 text-white backdrop-blur-lg transition-all duration-300 hover:rotate-90 hover:border-cyan-200 hover:bg-cyan-100 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              <X size={20} />
            </button>

            {/* Área visual: zoom, escáner y marcas técnicas */}
            <div className="group/visual relative min-h-[340px] overflow-hidden bg-[#111318] sm:min-h-[430px] md:min-h-[540px]">
              <img
                src={productoActivo.imagen}
                alt={productoActivo.nombre}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover/visual:scale-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
              <div className="pointer-events-none absolute inset-0 opacity-40"
                style={{ backgroundImage: "linear-gradient(rgba(180,225,245,0.06) 1px, transparent 1px)", backgroundSize: "100% 6px" }}
              />
              <div
                ref={modalScanRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 z-10 h-px bg-cyan-100 shadow-[0_0_14px_3px_rgba(165,225,255,0.5)]"
              />
              <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 border border-cyan-100/30 bg-black/50 px-3 py-2 text-[9px] uppercase tracking-[0.25em] text-cyan-100 backdrop-blur-md">
                <ScanLine size={13} /> PRODUCT SCAN / {productoActivo.codigo}
              </div>
              <span className="pointer-events-none absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.3em] text-white/70">
                URBAN BLACK — VISUAL ARCHIVE
              </span>
              <span className="pointer-events-none absolute bottom-6 right-6 text-[10px] tracking-[0.25em] text-cyan-100/80">
                001 / 001
              </span>
            </div>

            {/* Panel de información */}
            <div className="relative flex flex-col justify-center px-7 pb-9 pt-16 sm:px-10 md:px-12 md:py-14">
              <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-cyan-200/[0.035] blur-[90px]" />
              <div className="mb-9 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-cyan-100/75">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_12px_rgba(165,225,255,0.8)]" />
                DESIGN FILE / {productoActivo.codigo}
              </div>

              <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-zinc-500">URBAN BLACK / COLLECTION</p>
              <h3 className="mb-5 text-[clamp(2.3rem,4vw,3.7rem)] font-black uppercase leading-[0.98] tracking-[-0.055em]">
                {productoActivo.nombre}
              </h3>
              <p className="mb-9 inline-flex w-fit items-center border border-white/15 bg-white/[0.04] px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-zinc-300">
                {productoActivo.categoria}
              </p>

              <div className="border-t border-white/15 pt-6">
                <div className="mb-5 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-cyan-100/70">
                  <span>PRODUCT SPECIFICATION</span>
                  <ScanLine size={16} />
                </div>
                <p className="mb-4 text-sm leading-7 text-zinc-200">{productoActivo.descripcion}</p>
                <p className="text-sm leading-7 text-zinc-400">{productoActivo.detalles}</p>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-5 text-[9px] uppercase tracking-[0.22em] text-zinc-500">
                <span>NO RULES. NO LIMITS.</span>
                <span className="text-cyan-100/70">UB / 2026</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
