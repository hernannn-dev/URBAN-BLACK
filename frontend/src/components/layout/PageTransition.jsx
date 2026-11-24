import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Mantiene montadas las rutas actuales; anima su entrada sin retrasar la navegación.
export default function PageTransition({ children }) {
  const { pathname } = useLocation();
  const contenedorRef = useRef(null);
  const barridoRef = useRef(null);
  const lineaRef = useRef(null);

  useLayoutEffect(() => {
    const contenedor = contenedorRef.current;
    const barrido = barridoRef.current;
    const linea = lineaRef.current;
    if (!contenedor || !barrido || !linea) return;

    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducirMovimiento) {
      gsap.set(contenedor, { clearProps: "all" });
      gsap.set([barrido, linea], { autoAlpha: 0 });
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => ScrollTrigger.refresh(),
      });

      // Un velo luminoso corto, sin tapar la pantalla durante la navegación.
      tl.set(barrido, { autoAlpha: 1, scaleX: 0, transformOrigin: "left center" })
        .set(linea, { autoAlpha: 0, xPercent: -100 })
        .fromTo(
          contenedor,
          { autoAlpha: 0.65, y: 18, filter: "blur(7px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.65, ease: "power3.out" },
          0
        )
        .to(barrido, { scaleX: 1, duration: 0.28, ease: "power2.inOut" }, 0)
        .to(barrido, { autoAlpha: 0, duration: 0.35, ease: "power2.out" }, 0.29)
        .fromTo(
          linea,
          { autoAlpha: 0.75, xPercent: -100 },
          { autoAlpha: 0, xPercent: 100, duration: 0.7, ease: "power2.out" },
          0
        );
    }, contenedor.parentElement);

    return () => {
      ctx.revert();
      gsap.set(contenedor, { clearProps: "opacity,visibility,transform,filter" });
    };
  }, [pathname]);

  return (
    <div className="relative isolate">
      <div ref={contenedorRef}>{children}</div>
      <div
        ref={barridoRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 origin-left opacity-0"
        style={{ background: "linear-gradient(90deg, transparent, rgba(160,225,255,0.09), transparent)" }}
      />
      <div
        ref={lineaRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px opacity-0 shadow-[0_0_18px_3px_rgba(165,225,255,0.45)]"
        style={{ background: "linear-gradient(90deg, transparent, rgba(190,235,255,0.9), transparent)" }}
      />
    </div>
  );
}
