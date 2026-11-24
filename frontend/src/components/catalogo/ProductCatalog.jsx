import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";

export default function ProductCatalog({ productos = [], titulo = "THE COLLECTION" }) {
  const [filtroActivo, setFiltroActivo] = useState("TODOS");
  const [productoActivo, setProductoActivo] = useState(null);
  const [indiceImagen, setIndiceImagen] = useState(0);

  const categorias = useMemo(
    () => ["TODOS", ...new Set(productos.map((producto) => producto.categoria))],
    [productos]
  );

  const productosFiltrados = useMemo(() => {
    if (filtroActivo === "TODOS") return productos;
    return productos.filter((producto) => producto.categoria === filtroActivo);
  }, [productos, filtroActivo]);

  const imagenesActivas = productoActivo
    ? (Array.isArray(productoActivo.imagenes) && productoActivo.imagenes.length > 0
        ? productoActivo.imagenes
        : [productoActivo.imagen]).filter(Boolean)
    : [];

  function abrirProducto(producto) {
    setIndiceImagen(0);
    setProductoActivo(producto);
  }

  function cerrarProducto() {
    setProductoActivo(null);
    setIndiceImagen(0);
  }

  function cambiarImagen(direccion) {
    setIndiceImagen((actual) =>
      (actual + direccion + imagenesActivas.length) % imagenesActivas.length
    );
  }

  useEffect(() => {
    if (!productoActivo) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function manejarTeclado(evento) {
      if (evento.key === "Escape") cerrarProducto();
      if (imagenesActivas.length > 1 && evento.key === "ArrowRight") {
        setIndiceImagen((actual) => (actual + 1) % imagenesActivas.length);
      }
      if (imagenesActivas.length > 1 && evento.key === "ArrowLeft") {
        setIndiceImagen((actual) => (actual - 1 + imagenesActivas.length) % imagenesActivas.length);
      }
    }
    window.addEventListener("keydown", manejarTeclado);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener("keydown", manejarTeclado);
    };
  }, [productoActivo, imagenesActivas.length]);

  return (
    <section className="bg-[#08090b] px-6 py-20 text-white lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 border-b border-white/10 pb-8">
          <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-zinc-500">
            URBAN BLACK / SELECTED PIECES
          </p>
          <h2 className="text-4xl font-black uppercase tracking-[-0.05em] md:text-6xl">
            {titulo}
          </h2>
        </div>

        <div className="mb-10 flex flex-wrap gap-3">
          {categorias.map((categoria) => (
            <button
              key={categoria}
              type="button"
              onClick={() => setFiltroActivo(categoria)}
              className={`border px-5 py-3 text-[11px] font-semibold uppercase tracking-widest transition-all duration-300 ${
                filtroActivo === categoria
                  ? "border-white bg-white text-black"
                  : "border-white/20 text-zinc-400 hover:border-white hover:text-white"
              }`}
            >
              {categoria}
            </button>
          ))}
        </div>

        {productosFiltrados.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productosFiltrados.map((producto) => (
              <article
                key={producto.id}
                className="group overflow-hidden border border-white/10 bg-[#101114] transition-colors duration-500 hover:border-white/40"
              >
                <div className="relative h-[430px] overflow-hidden bg-[#17181b]">
                  <img
                    src={producto.imagen || producto.imagenes?.[0]}
                    alt={producto.nombre}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 border border-white/20 bg-black/60 px-3 py-2 text-[10px] tracking-widest backdrop-blur-md">
                    {producto.codigo}
                  </span>
                </div>
                <div className="p-6">
                  <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    {producto.categoria}
                  </p>
                  <h3 className="text-xl font-black uppercase tracking-tight">
                    {producto.nombre}
                  </h3>
                  <button
                    type="button"
                    onClick={() => abrirProducto(producto)}
                    className="mt-6 flex w-full items-center justify-between border-t border-white/10 pt-5 text-xs font-semibold uppercase tracking-widest text-zinc-300 transition hover:text-white"
                  >
                    Ver detalles
                    <ArrowUpRight size={19} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-white/10 p-12 text-center text-zinc-500">
            No hay productos disponibles en esta colección.
          </div>
        )}
      </div>

      {productoActivo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-xl"
          onClick={cerrarProducto}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={productoActivo.nombre}
            className="relative grid w-full max-w-5xl overflow-hidden border border-white/20 bg-[#101114] md:grid-cols-2"
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              type="button"
              onClick={cerrarProducto}
              aria-label="Cerrar detalles"
              className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center border border-white/30 bg-black/70 text-white hover:bg-white hover:text-black"
            >
              <X size={20} />
            </button>

            <div className="min-w-0 bg-[#17181b]">
              <div className="relative h-[350px] md:h-[480px]">
                {imagenesActivas.length > 0 && (
                  <img
                    src={imagenesActivas[indiceImagen]}
                    alt={`${productoActivo.nombre} - fotografía ${indiceImagen + 1}`}
                    className="h-full w-full object-cover"
                  />
                )}
                {imagenesActivas.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => cambiarImagen(-1)}
                      aria-label="Fotografía anterior"
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/70 hover:bg-white hover:text-black"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      onClick={() => cambiarImagen(1)}
                      aria-label="Fotografía siguiente"
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/70 hover:bg-white hover:text-black"
                    >
                      <ChevronRight size={22} />
                    </button>
                    <span className="absolute bottom-4 right-4 bg-black/70 px-3 py-2 text-xs tracking-widest">
                      {indiceImagen + 1} / {imagenesActivas.length}
                    </span>
                  </>
                )}
              </div>
              {imagenesActivas.length > 1 && (
                <div className="flex gap-2 overflow-x-auto p-3">
                  {imagenesActivas.map((imagen, indice) => (
                    <button
                      key={`${imagen}-${indice}`}
                      type="button"
                      onClick={() => setIndiceImagen(indice)}
                      aria-label={`Ver fotografía ${indice + 1}`}
                      aria-pressed={indiceImagen === indice}
                      className={`h-16 w-16 shrink-0 overflow-hidden border-2 ${
                        indiceImagen === indice ? "border-white" : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={imagen} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="mb-5 text-xs uppercase tracking-[0.3em] text-zinc-500">
                {productoActivo.codigo}
              </p>
              <h2 className="mb-6 text-4xl font-black uppercase tracking-tight">
                {productoActivo.nombre}
              </h2>
              <p className="mb-6 text-sm uppercase tracking-widest text-zinc-400">
                {productoActivo.categoria}
              </p>
              <p className="text-sm leading-8 text-zinc-300">
                {productoActivo.descripcion}
              </p>
              {productoActivo.detalles && (
                <p className="mt-5 text-sm leading-8 text-zinc-500">
                  {productoActivo.detalles}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
