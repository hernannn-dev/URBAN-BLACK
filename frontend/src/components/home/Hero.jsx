import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowUpRight, ArrowDown } from "lucide-react";

const PARTICULAS = Array.from({ length: 55 }, (_, i) => ({
  id: i,
  left: `${(i * 37.7 + 11) % 100}%`,
  top: `${(i * 61.3 + 7) % 100}%`,
  size: i % 6 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
}));

export default function Hero() {
  const heroRef = useRef(null);
  const fondoRef = useRef(null);
  const particulasRef = useRef(null);
  const portalRef = useRef(null);
  const luzRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const fondo = fondoRef.current;
    const particulas = particulasRef.current;
    const portal = portalRef.current;
    const luz = luzRef.current;
    if (!hero || !fondo || !particulas || !portal || !luz) return;

    // Animaciones habilitadas explícitamente para esta portada.
    // Para producción, ofrecer un control de movimiento accesible.

    // Referencias directas: no dependemos de selectores globales ni de gsap.context().
    const textos = hero.querySelectorAll(".hero-reveal");
    const puntos = hero.querySelectorAll(".hero-particle");
    const animaciones = [];

    // El desplazamiento del cursor se aplica sobre un contenedor diferente
    // al del zoom continuo, para evitar que ambas animaciones compitan.
    const capaCamara = fondo.parentElement;
    gsap.set(capaCamara, { x: 0, y: 0, force3D: true });
    gsap.set(fondo, { scale: 1.09, transformOrigin: "center center", force3D: true });
    gsap.set(portal, { xPercent: -50, yPercent: -50, transformOrigin: "center center" });
    gsap.set(luz, { xPercent: -50, yPercent: -50 });

    animaciones.push(gsap.fromTo(textos,
      { y: 32, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out" }
    ));
    animaciones.push(gsap.to(fondo, {
      scale: 1.19, duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut"
    }));
    animaciones.push(gsap.to(portal, {
      rotation: 360, duration: 28, repeat: -1, ease: "none"
    }));
    animaciones.push(gsap.to(luz, {
      scale: 1.5, opacity: 0.75, duration: 2.3,
      repeat: -1, yoyo: true, ease: "sine.inOut"
    }));
    puntos.forEach((punto, i) => {
      animaciones.push(gsap.fromTo(punto,
        { y: 35 + (i % 5) * 9, opacity: 0.15 },
        { y: -95 - (i % 4) * 18, opacity: i % 4 === 0 ? 1 : 0.7,
          duration: 2.8 + (i % 6) * 0.5, delay: -(i % 9) * 0.45,
          repeat: -1, yoyo: true, ease: "sine.inOut" }
      ));
    });

    // El cursor actualiza un destino; el ticker de GSAP interpola cada frame.
    // La transformación se aplica al contenedor de cámara (no al zoom de fondo).
    const objetivo = { x: 0, y: 0 };
    const actual = { x: 0, y: 0 };
    const mover = (e) => {
      if (e.pointerType === "touch") return;
      const r = hero.getBoundingClientRect();
      objetivo.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      objetivo.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    };
    const salir = () => {
      objetivo.x = 0;
      objetivo.y = 0;
    };
    const actualizar = (_time, deltaTime) => {
      // Suavizado independiente de los FPS, controlado por GSAP.
      const suavidad = 1 - Math.exp(-deltaTime / 180);
      actual.x += (objetivo.x - actual.x) * suavidad;
      actual.y += (objetivo.y - actual.y) * suavidad;

      // Misma técnica CSS que funcionó en la consola, ahora con inercia GSAP.
      capaCamara.style.transform = `translate3d(${(-actual.x * 95).toFixed(2)}px, ${(-actual.y * 58).toFixed(2)}px, 0)`;
      particulas.style.transform = `translate3d(${(actual.x * 110).toFixed(2)}px, ${(actual.y * 75).toFixed(2)}px, 0)`;
      // El anillo conserva su rotación GSAP y se desplaza con otra velocidad.
      gsap.set(portal, { x: actual.x * 30, y: actual.y * 22 });
    };
    hero.addEventListener("pointermove", mover);
    hero.addEventListener("pointerleave", salir);
    gsap.ticker.add(actualizar);

    return () => {
      hero.removeEventListener("pointermove", mover);
      hero.removeEventListener("pointerleave", salir);
      gsap.ticker.remove(actualizar);
      capaCamara.style.transform = "";
      particulas.style.transform = "";
      animaciones.forEach((a) => a.kill());
      gsap.killTweensOf([capaCamara, fondo, particulas, portal, luz, ...puntos, ...textos]);
    };
  }, []);

  return (
    <section id="inicio" ref={heroRef} className="relative isolate min-h-[760px] overflow-hidden bg-[#050505] lg:min-h-screen">
      {/* Imagen de fondo: cambia el nombre si tu imagen tiene otro archivo. */}
      <div className="pointer-events-none absolute -inset-[12%] will-change-transform">
        <div
          ref={fondoRef}
          className="absolute inset-0 bg-cover bg-[position:58%_center] will-change-transform lg:bg-center"
          style={{ backgroundImage: "url('/images/hero-urban.jpg')" }}
        />
      </div>

      {/* Profundidad: capas superpuestas, sin tapar botones ni navegación. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/30 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

      <div
        ref={portalRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-[54%] top-[45%] h-[min(42vw,530px)] w-[min(42vw,530px)] rounded-full border border-dashed border-white/35 will-change-transform"
        style={{ transformOrigin: "center center" }}
      />
      <div
        ref={luzRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-[54%] top-[45%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100/15 blur-[100px]"
      />

      <div ref={particulasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] will-change-transform">
        {PARTICULAS.map((p) => (
          <span
            key={p.id}
            className="hero-particle absolute rounded-full bg-cyan-100 shadow-[0_0_10px_2px_rgba(186,230,253,0.65)]"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[760px] max-w-7xl flex-col justify-center px-6 pb-28 pt-32 lg:min-h-screen lg:px-10">
        <div className="max-w-[560px]">
          <p className="hero-reveal mb-7 text-[10px] font-medium uppercase tracking-[0.5em] text-zinc-300">
            The future collection / 2026
          </p>
          <h1 className="hero-reveal text-[clamp(4rem,8vw,7rem)] font-black uppercase leading-[0.85] tracking-[-0.075em] text-white">
            URBAN<br />FUTURE<span className="text-zinc-500">.</span>
          </h1>
          <div className="hero-reveal mt-9 h-px w-20 bg-white/60" />
          <p className="hero-reveal mt-7 max-w-sm text-sm leading-7 text-zinc-300">
            El futuro no se espera. Se viste. Una nueva dimensión del estilo urbano.
          </p>
          <a
            href="#colecciones"
            className="hero-reveal mt-9 inline-flex items-center gap-4 border border-white/40 bg-white/10 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-lg transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            Explorar colección <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-6 z-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-zinc-300 lg:left-10">
        <ArrowDown size={16} /> Descubre el futuro
      </div>
      <div className="pointer-events-none absolute bottom-8 right-6 z-10 hidden text-[10px] tracking-[0.25em] text-zinc-400 md:block lg:right-10">
        COLLECTION 001 — URBAN BLACK
      </div>
    </section>
  );
}
