/// <reference types="vite/client" />

import { useEffect, useState } from "react";
import type { EventoGaleria } from "../data/content";
import { Icon } from "./ui";

export default function CarruselFotos({ fotos, titulo }: { fotos: EventoGaleria["fotos"]; titulo: string }) {
  const [indiceFoto, setIndiceFoto] = useState(0);
  const [reproduciendo, setReproduciendo] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const foto = fotos[indiceFoto];
  const cantidadFotos = fotos.length;

  useEffect(() => {
    const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)");
    const actualizarPreferencia = () => {
      if (movimientoReducido.matches) setReproduciendo(false);
    };
    movimientoReducido.addEventListener("change", actualizarPreferencia);
    return () => movimientoReducido.removeEventListener("change", actualizarPreferencia);
  }, []);

  useEffect(() => {
    if (!reproduciendo || cantidadFotos < 2) return;
    const temporizador = window.setTimeout(() => {
      setIndiceFoto((indice) => (indice + 1) % cantidadFotos);
    }, 3000);
    return () => window.clearTimeout(temporizador);
  }, [reproduciendo, cantidadFotos, indiceFoto]);

  if (!foto) return null;
  const urlFoto = `${import.meta.env.BASE_URL}${foto.archivo}`;

  return (
    <div role="region" aria-roledescription="carrusel" aria-label={`Fotografías: ${titulo}`} className="max-w-4xl">
      <div className="relative">
        <a
          href={urlFoto}
          target="_blank"
          rel="noreferrer"
          aria-label={`Ver fotografía completa: ${foto.descripcion} (abre en otra pestaña)`}
          className="block overflow-hidden rounded-xl border border-white/10 bg-ink-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lima-300"
        >
          <img src={urlFoto} alt={foto.descripcion} decoding="async" className="aspect-[16/10] w-full object-contain" />
        </a>
        <button
          type="button"
          onClick={() => setIndiceFoto((indice) => (indice + cantidadFotos - 1) % cantidadFotos)}
          disabled={cantidadFotos < 2}
          aria-label="Fotografía anterior"
          className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-ink-950/85 text-white hover:border-lima-400 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lima-300 sm:left-4"
        >
          <Icon name="arrow" className="h-5 w-5 rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => setIndiceFoto((indice) => (indice + 1) % cantidadFotos)}
          disabled={cantidadFotos < 2}
          aria-label="Fotografía siguiente"
          className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-ink-950/85 text-white hover:border-lima-400 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lima-300 sm:right-4"
        >
          <Icon name="arrow" className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p aria-live={reproduciendo ? "off" : "polite"} className="text-xs text-emerald-50/60">
          {indiceFoto + 1} / {cantidadFotos} <span className="sr-only">— {foto.descripcion}</span>
        </p>
        {cantidadFotos > 1 && (
          <button
            type="button"
            onClick={() => setReproduciendo((activo) => !activo)}
            className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-emerald-50/80 hover:border-lima-500/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lima-300"
          >
            {reproduciendo ? "Pausar reproducción" : "Reanudar reproducción"}
          </button>
        )}
      </div>
    </div>
  );
}
