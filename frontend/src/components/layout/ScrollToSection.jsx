import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollToSection() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    let cancelado = false;
    let temporizador;
    let frame;
    let intentos = 0;

    // Restablecer la posición antes de que se pinte la nueva página.
    // No esperamos 100 ms: ese retraso producía el salto visible.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const irASeccion = () => {
      if (cancelado) return;

      if (!hash) {
        frame = requestAnimationFrame(() => {
          if (!cancelado) ScrollTrigger.refresh();
        });
        return;
      }

      const id = decodeURIComponent(hash.slice(1));
      const elemento = document.getElementById(id);

      if (elemento) {
        elemento.scrollIntoView({ behavior: "instant", block: "start" });
        frame = requestAnimationFrame(() => {
          if (!cancelado) ScrollTrigger.refresh();
        });
      } else if (intentos < 20) {
        intentos += 1;
        temporizador = window.setTimeout(irASeccion, 100);
      }
    };

    // El hash puede apuntar a un elemento que se monta con la ruta nueva.
    irASeccion();

    return () => {
      cancelado = true;
      window.clearTimeout(temporizador);
      cancelAnimationFrame(frame);
    };
  }, [pathname, hash]);

  return null;
}
