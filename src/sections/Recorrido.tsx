import { useMemo, useState } from "react";
import { ACTIVIDADES, AGENDA_FILTROS, ARCHIVO_SOCIAL, DESTACADOS_HISTORICOS, EVENTO_SENADO } from "../data/content";
import CarruselFotos from "../components/CarruselFotos";
import { Badge, DemoBadge, Icon, Panel, Reveal, SectionTitle, Tabs } from "../components/ui";

const MESES = ["", "ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];

const tonoAlcance: Record<string, "lima" | "cian" | "ambar" | "violeta"> = {
  Local: "cian",
  Provincial: "ambar",
  Nacional: "lima",
  Internacional: "violeta",
};

function fechaCorta(fecha: string) {
  return `${fecha.slice(8, 10)} ${MESES[Number(fecha.slice(5, 7))]} ${fecha.slice(0, 4)}`;
}

function periodo(fecha: string, fechaFin?: string) {
  if (!fechaFin) return fechaCorta(fecha);
  const mismoMes = fecha.slice(0, 7) === fechaFin.slice(0, 7);
  if (mismoMes) return `${fecha.slice(8, 10)}–${fechaFin.slice(8, 10)} ${MESES[Number(fecha.slice(5, 7))]} ${fecha.slice(0, 4)}`;
  return `${fechaCorta(fecha)} — ${fechaCorta(fechaFin)}`;
}

export default function Recorrido() {
  const [filtro, setFiltro] = useState<(typeof AGENDA_FILTROS)[number]>("Todos");

  const realizadas = useMemo(
    () =>
      ACTIVIDADES
        .filter((actividad) => !actividad.demo && !actividad.contexto)
        .sort((a, b) => b.fecha.localeCompare(a.fecha)),
    [],
  );
  const agenda = useMemo(
    () => ACTIVIDADES.filter((actividad) => actividad.demo).sort((a, b) => a.fecha.localeCompare(b.fecha)),
    [],
  );
  const lista = useMemo(
    () => realizadas.filter((actividad) => filtro === "Todos" || actividad.tipo === filtro),
    [filtro, realizadas],
  );
  const porTipo = useMemo(() => {
    const conteo = new Map<string, number>();
    realizadas.forEach((actividad) => conteo.set(actividad.tipo, (conteo.get(actividad.tipo) ?? 0) + 1));
    return [...conteo.entries()].sort((a, b) => b[1] - a[1]);
  }, [realizadas]);
  const maxTipo = Math.max(...porTipo.map(([, cantidad]) => cantidad), 1);

  return (
    <div className="space-y-14">
      <SectionTitle
        kicker="Recorrido"
        titulo="Actividades realizadas, archivo y memoria colectiva"
        bajada="Cronología pública de acciones, encuentros y producción de conocimiento de Acción Cannábica. Cada actividad remite a una fuente y la galería conserva los materiales originales como vínculos, sin republicar contenido social sin autorización."
        icono="calendar"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Panel className="p-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-50/45">Actividades documentadas</p>
          <p className="mt-1 text-3xl font-bold text-grad">{realizadas.length}</p>
          <p className="mt-1 text-[11px] text-emerald-50/50">cronología con referencias públicas</p>
        </Panel>
        <Panel className="p-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-50/45">Alcance nacional</p>
          <p className="mt-1 text-3xl font-bold text-grad">{realizadas.filter((actividad) => actividad.alcance === "Nacional").length}</p>
          <p className="mt-1 text-[11px] text-emerald-50/50">acciones federales y de incidencia</p>
        </Panel>
        <Panel className="p-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-50/45">Territorios</p>
          <p className="mt-1 text-3xl font-bold text-grad">{new Set(realizadas.map((actividad) => actividad.provincia)).size}</p>
          <p className="mt-1 text-[11px] text-emerald-50/50">sedes y ámbitos documentados</p>
        </Panel>
        <Panel className="p-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-50/45">Por tipo</p>
          <div className="mt-2 space-y-1.5">
            {porTipo.slice(0, 3).map(([tipo, cantidad]) => (
              <div key={tipo} className="flex items-center gap-2">
                <span className="w-20 shrink-0 truncate text-[10px] text-emerald-50/60">{tipo}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/8">
                  <span className="block h-full rounded-full bg-gradient-to-r from-verde-400 to-lima-400" style={{ width: `${(cantidad / maxTipo) * 100}%` }} />
                </span>
                <span className="font-mono text-[10px] text-emerald-50/50">{cantidad}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <section aria-labelledby="cronologia-recorrido">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-lima-400/80">Cronología pública</p>
            <h2 id="cronologia-recorrido" className="mt-1 text-xl font-semibold text-white">Actividades realizadas</h2>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-emerald-50/55">
              Del registro más reciente al más antiguo. Se muestran solamente actividades identificables con una fuente pública.
            </p>
          </div>
          <Tabs opciones={AGENDA_FILTROS} activa={filtro} onChange={setFiltro} />
        </div>

        <div className="relative">
          <div className="absolute bottom-0 left-[31px] top-0 hidden w-px bg-gradient-to-b from-lima-400/60 via-verde-400/25 to-transparent sm:block" aria-hidden="true" />
          <div className="space-y-5">
            {lista.map((actividad, indice) => (
              <Reveal key={`${actividad.titulo}-${actividad.fecha}`} delay={Math.min(indice * 50, 300)}>
                <article className="relative sm:pl-16">
                  <div className="absolute left-0 top-5 hidden h-16 w-16 flex-col items-center justify-center rounded-2xl border border-lima-500/25 bg-ink-950/95 shadow-lg shadow-black/30 sm:flex" aria-hidden="true">
                    <span className="font-mono text-lg font-bold leading-none text-lima-300">{actividad.fecha.slice(8, 10)}</span>
                    <span className="font-mono text-[10px] text-emerald-50/60">{MESES[Number(actividad.fecha.slice(5, 7))]}</span>
                    <span className="font-mono text-[9px] text-emerald-50/40">{actividad.fecha.slice(0, 4)}</span>
                  </div>
                  <Panel className="p-5 sm:p-6" hover={false}>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="slate">{actividad.tipo}</Badge>
                      <Badge tone={tonoAlcance[actividad.alcance]}>{actividad.alcance}</Badge>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-50/45 sm:hidden">
                        {periodo(actividad.fecha, actividad.fechaFin)}
                      </span>
                      {actividad.galeriaId && <Badge tone="violeta">Con galería</Badge>}
                    </div>
                    <h3 className="mt-3 text-base font-semibold leading-snug text-white">{actividad.titulo}</h3>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-emerald-50/55">
                      <span className="inline-flex items-center gap-1.5"><Icon name="calendar" className="h-3.5 w-3.5" />{periodo(actividad.fecha, actividad.fechaFin)}</span>
                      <span className="inline-flex items-center gap-1.5"><Icon name="pin" className="h-3.5 w-3.5" />{actividad.lugar} · {actividad.provincia}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-emerald-50/65">{actividad.detalle}</p>
                    {actividad.fuentes && actividad.fuentes.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2" aria-label="Fuentes de la actividad">
                        {actividad.fuentes.map((fuente) => (
                          <a
                            key={`${fuente.plataforma}-${fuente.url}`}
                            href={fuente.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] font-semibold text-emerald-50/70 transition hover:border-lima-500/40 hover:text-lima-200"
                          >
                            <span className="text-lima-400">{fuente.plataforma}</span>
                            <span className="max-w-56 truncate">{fuente.etiqueta}</span>
                            <Icon name="arrow" className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </Panel>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {lista.length === 0 && (
          <Panel className="p-10 text-center">
            <p className="text-sm text-emerald-50/60">No hay actividades documentadas para este filtro.</p>
          </Panel>
        )}
      </section>

      <section aria-labelledby="galeria-recorrido">
        <div className="mb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-violeta-400/80">Galería de fotos y reels</p>
          <h2 id="galeria-recorrido" className="mt-1 text-xl font-semibold text-white">Registro audiovisual</h2>
          <p className="mt-2 max-w-3xl text-xs leading-relaxed text-emerald-50/55">
            Las fotos locales corresponden al evento del Senado y están autorizadas por la organización. Los contenidos restantes se consultan en su publicación original, con acceso directo a Facebook, Instagram o YouTube.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
          <Panel className="p-5 sm:p-6" hover={false}>
            <CarruselFotos fotos={EVENTO_SENADO.fotos} titulo={EVENTO_SENADO.titulo} />
          </Panel>
          <Panel className="flex flex-col justify-between p-5 sm:p-6" hover={false}>
            <div>
              <Badge tone="violeta">27 NOV 2026</Badge>
              <h3 className="mt-3 text-base font-semibold text-white">{EVENTO_SENADO.titulo}</h3>
              <p className="mt-2 text-xs leading-relaxed text-emerald-50/60">
                Fotografías institucionales y registro audiovisual de la presentación realizada en el Senado de la Nación.
              </p>
            </div>
            <div className="mt-5 space-y-3">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${EVENTO_SENADO.videos[0]?.idYoutube ?? ""}`}
                title="Registro audiovisual de la presentación en el Senado"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="aspect-video w-full rounded-xl border border-white/10 bg-ink-900"
              />
              <a href="https://www.instagram.com/accannabica/p/Dgfb9jjEX9U/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-lima-300 hover:text-lima-200">
                Ver crónica en Instagram <Icon name="arrow" className="h-3 w-3" />
              </a>
            </div>
          </Panel>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {ARCHIVO_SOCIAL.map((archivo) => (
            <a key={archivo.url} href={archivo.url} target="_blank" rel="noreferrer" className="group">
              <Panel className="h-full p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-lima-300">
                    <Icon name={archivo.icono} className="h-5 w-5" />
                  </span>
                  <Badge tone={archivo.plataforma === "Facebook" ? "cian" : "rose"}>{archivo.tipo}</Badge>
                </div>
                <h3 className="mt-4 text-sm font-semibold text-white">{archivo.titulo}</h3>
                <p className="mt-2 text-xs leading-relaxed text-emerald-50/55">{archivo.descripcion}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-50/65 group-hover:text-lima-200">
                  Abrir en {archivo.plataforma} <Icon name="arrow" className="h-3 w-3" />
                </span>
              </Panel>
            </a>
          ))}
        </div>

        <Panel className="mt-6 p-5 sm:p-6" hover={false}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-white">Archivo histórico en Instagram</h3>
              <p className="mt-1 text-xs text-emerald-50/55">Historias destacadas públicas de marchas, congresos y semanas de actividad.</p>
            </div>
            <a href="https://www.facebook.com/accannabica/past_hosted_events?locale=es_LA" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-50/60 hover:text-lima-200">
              Eventos pasados de Facebook <Icon name="arrow" className="h-3 w-3" />
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {DESTACADOS_HISTORICOS.map((destacado) => (
              <a key={destacado.url} href={destacado.url} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] font-medium text-emerald-50/65 transition hover:border-violeta-400/50 hover:text-violeta-300">
                {destacado.titulo}
              </a>
            ))}
          </div>
          <p className="mt-4 text-[10px] leading-relaxed text-emerald-50/40">
            Facebook puede requerir iniciar sesión para mostrar el contenido de eventos, fotos o reels. En esos casos se conserva el enlace público y no se presentan detalles no verificables.
          </p>
        </Panel>
      </section>

      <section aria-labelledby="agenda-recorrido">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <h2 id="agenda-recorrido" className="text-xl font-semibold text-white">Agenda a confirmar</h2>
          <DemoBadge texto="Datos de demostración" />
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {agenda.map((actividad) => (
            <Panel key={`${actividad.titulo}-${actividad.fecha}`} className="p-5" hover={false}>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="ambar">{actividad.tipo}</Badge>
                <span className="font-mono text-[10px] uppercase tracking-wider text-amber-200/70">{fechaCorta(actividad.fecha)}</span>
              </div>
              <h3 className="mt-3 text-sm font-semibold text-white">{actividad.titulo}</h3>
              <p className="mt-1 text-[11px] text-emerald-50/50">{actividad.lugar} · {actividad.provincia}</p>
              <p className="mt-2 text-[11px] leading-relaxed text-emerald-50/60">{actividad.detalle}</p>
            </Panel>
          ))}
        </div>
      </section>
    </div>
  );
}
