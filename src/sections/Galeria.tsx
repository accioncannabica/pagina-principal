import { useEffect, useState } from "react";
import { Icon } from "../components/ui";
import CarruselFotos from "../components/CarruselFotos";
import { GALERIA } from "../data/content";

function eventoDesdeHash() {
  const [vista, id] = window.location.hash.slice(1).split("/");
  if (vista !== "galeria") return GALERIA[0]?.id;
  return GALERIA.find((evento) => evento.id === id)?.id ?? GALERIA[0]?.id;
}

export default function Galeria() {
  const [eventoId, setEventoId] = useState(eventoDesdeHash);
  const evento = GALERIA.find((item) => item.id === eventoId);

  useEffect(() => {
    const actualizarEvento = () => setEventoId(eventoDesdeHash());
    window.addEventListener("hashchange", actualizarEvento);
    return () => window.removeEventListener("hashchange", actualizarEvento);
  }, []);

  return (
    <div className="space-y-8">
      {GALERIA.length === 0 ? (
        <p className="text-sm text-emerald-50/60">Todavía no hay eventos en la galería.</p>
      ) : (
        <div role="group" aria-label="Seleccionar evento" className="flex flex-wrap gap-2">
          {GALERIA.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={eventoId === item.id}
              onClick={() => {
                setEventoId(item.id);
                history.replaceState(null, "", `#galeria/${item.id}`);
              }}
              className={`rounded-xl border px-4 py-2 text-left text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lima-300 ${
                eventoId === item.id
                  ? "border-lima-500/60 bg-lima-500/15 text-lima-200"
                  : "border-white/10 bg-white/[0.03] text-emerald-50/60 hover:border-white/25 hover:text-white"
              }`}
            >
              <span className="block font-mono">{item.fecha}</span>
              <span className="mt-1 block">{item.titulo}</span>
            </button>
          ))}
        </div>
      )}

      {evento && (
        <section aria-labelledby={`evento-${evento.id}`} className="space-y-6">
          <h2 id={`evento-${evento.id}`} className="sr-only">{evento.titulo}</h2>

          {evento.fotos.length > 0 && (
            <div>
              <h3 className="mb-4 text-sm font-semibold text-emerald-50/80">Fotografías</h3>
              <CarruselFotos key={evento.id} fotos={evento.fotos} titulo={evento.titulo} />
            </div>
          )}

          {evento.videos.length > 0 && (
            <div>
              <h3 className="mb-4 text-sm font-semibold text-emerald-50/80">Videos</h3>
              <div className="grid gap-6 lg:grid-cols-2">
                {evento.videos.map((video) => (
                  <div key={video.idYoutube} className="space-y-3">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.idYoutube}`}
                      title={video.titulo}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="aspect-video w-full rounded-xl border border-white/10 bg-ink-900"
                    />
                    <a href={`https://www.youtube.com/watch?v=${video.idYoutube}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-lima-300 hover:text-lima-200">
                      Ver en YouTube <Icon name="arrow" className="h-3 w-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
