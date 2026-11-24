import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Estas colecciones podrán administrarse desde Laravel posteriormente.
const categorias = [
  { numero: "01", nombre: "HOMBRE", subtitulo: "Nueva generación de streetwear", imagen: "/images/category-men.jpg", enlace: "/hombre" },
  { numero: "02", nombre: "MUJER", subtitulo: "Diseñado para romper límites", imagen: "/images/category-women.jpg", enlace: "/mujer" },
  { numero: "03", nombre: "ACCESORIOS", subtitulo: "Los detalles definen el futuro", imagen: "/images/category-accessories.jpg", enlace: "/accesorios" },
  { numero: "04", nombre: "COLECCIÓN 001", subtitulo: "Explora la nueva era", imagen: "/images/category-collection.jpg", enlace: "/#destacados" },
];

function CategoryCard({ categoria }) {
  const cardRef = useRef(null);
  const tiltRef = useRef(null);
  const imageRef = useRef(null);
  const shineRef = useRef(null);
  const contentRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const tilt = tiltRef.current;
    const image = imageRef.current;
    const shine = shineRef.current;
    const content = contentRef.current;
    if (!card || !tilt || !image || !shine || !content) return;

    gsap.set(tilt, { transformPerspective: 1000, transformOrigin: "center center", force3D: true });
    gsap.set(image, { scale: 1.08, force3D: true });
    gsap.set(shine, { opacity: 0 });
    gsap.set(content, { y: 0 });

    const rotateX = gsap.quickTo(tilt, "rotationX", { duration: 0.55, ease: "power3.out" });
    const rotateY = gsap.quickTo(tilt, "rotationY", { duration: 0.55, ease: "power3.out" });
    const imageX = gsap.quickTo(image, "x", { duration: 0.65, ease: "power3.out" });
    const imageY = gsap.quickTo(image, "y", { duration: 0.65, ease: "power3.out" });
    const contentY = gsap.quickTo(content, "y", { duration: 0.55, ease: "power3.out" });
    const shineOpacity = gsap.quickTo(shine, "opacity", { duration: 0.35 });

    const move = (event) => {
      if (event.pointerType === "touch") return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      rotateX(-y * 15);
      rotateY(x * 15);
      imageX(-x * 25);
      imageY(-y * 25);
      contentY(-7);
      shine.style.background = `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(210,240,255,0.27), rgba(140,210,255,0.07) 25%, transparent 62%)`;
      shineOpacity(1);
    };

    const reset = () => {
      rotateX(0);
      rotateY(0);
      imageX(0);
      imageY(0);
      contentY(0);
      shineOpacity(0);
    };

    const enter = (event) => {
      if (event.pointerType === "touch") return;
      gsap.to(image, { scale: 1.18, duration: 0.8, ease: "power3.out", overwrite: "auto" });
    };
    const leave = () => {
      reset();
      gsap.to(image, { scale: 1.08, duration: 0.8, ease: "power3.out", overwrite: "auto" });
    };

    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", leave);
    card.addEventListener("blur", reset);

    animationRef.current = [rotateX, rotateY, imageX, imageY, contentY, shineOpacity];
    return () => {
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", leave);
      card.removeEventListener("blur", reset);
      animationRef.current?.forEach((fn) => fn.tween?.kill());
      gsap.killTweensOf([tilt, image, shine, content]);
    };
  }, []);

  return (
    <div ref={cardRef} className="category-card relative h-[460px]" style={{ perspective: "1100px" }}>
      <div ref={tiltRef} className="group relative h-full w-full will-change-transform" style={{ transformStyle: "preserve-3d" }}>
        <Link
          to={categoria.enlace}
          className="relative isolate block h-full w-full overflow-hidden border border-white/10 bg-[#151619] transition-colors duration-500 hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          aria-label={`Explorar colección ${categoria.nombre}`}
        >
          <img
            ref={imageRef}
            src={categoria.imagen}
            alt={`Colección ${categoria.nombre}`}
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover will-change-transform"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/15 to-black/20" />
          <div ref={shineRef} className="pointer-events-none absolute inset-0 z-[1] opacity-0" />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-px bg-gradient-to-r from-transparent via-cyan-100/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="pointer-events-none absolute left-6 top-6 z-[2] text-xs font-medium tracking-[0.25em] text-white/80">
            / {categoria.numero}
          </span>
          <span className="pointer-events-none absolute right-5 top-5 z-[2] flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 backdrop-blur-md transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
            <ArrowUpRight size={19} />
          </span>
          <div ref={contentRef} className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] p-6 will-change-transform">
            <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-zinc-300">{categoria.subtitulo}</p>
            <h3 className="text-2xl font-black uppercase tracking-[-0.04em]">{categoria.nombre}</h3>
            <div className="mt-5 h-px w-full origin-left scale-x-50 bg-white/50 transition-transform duration-500 group-hover:scale-x-100" />
          </div>
        </Link>
      </div>
    </div>
  );
}

export default function Categories() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      gsap.from(".category-card", {
        scrollTrigger: { trigger: section, start: "top 80%", once: true },
        opacity: 0,
        y: 70,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="colecciones" ref={sectionRef} className="relative overflow-hidden bg-[#08090b] px-6 py-24 text-white lg:px-10 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[70%] -translate-x-1/2 rounded-full bg-white/[0.035] blur-[100px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.45em] text-zinc-500">URBAN BLACK / EXPLORE</p>
            <h2 className="text-5xl font-black uppercase leading-none tracking-[-0.06em] md:text-7xl">
              EXPLORE<br /><span className="text-zinc-600">THE FUTURE.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-zinc-400">
            Una nueva visión del estilo urbano. Descubre las colecciones que representan nuestra identidad.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categorias.map((categoria) => <CategoryCard key={categoria.numero} categoria={categoria} />)}
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">NO RULES. NO LIMITS.</p>
          <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">URBAN BLACK © 2026</p>
        </div>
      </div>
    </section>
  );
}
