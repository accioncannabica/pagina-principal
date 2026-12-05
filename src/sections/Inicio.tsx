import { EVENTO_SENADO, KPIS, NOTICIAS, NOVEDAD_SENADO, ORG } from "../data/content";
import { GEO_CALOR, RADAR_ACCA, SERIE_MENSUAL } from "../data/eda";
import { AreaStream, MapaCalorGeo, Radar } from "../components/charts";
import { Badge, Boton, Counter, Icon, Panel, Reveal, SectionTitle } from "../components/ui";
import CarruselFotos from "../components/CarruselFotos";
import { upcomingEvents } from "../observatorio/lib/culture";
import { useOpenData } from "../observatorio/lib/openData";
import type { Vista } from "../types";

const SERIES = [
  { key: "consultas", label: "Consultas", color: "#a3e635" },
  { key: "talleres", label: "Talleres", color: "#34d399" },
  { key: "prensa", label: "Prensa", color: "#22d3ee" },
];

export default function Inicio({ irA, irAGaleria, irACultura }: { irA: (v: Vista) => void; irAGaleria: (id: string) => void; irACultura: () => void }) {
  const ultimas = [...NOTICIAS].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 3);
  const datosObservatorio = useOpenData("cultura");
  const proximas = upcomingEvents(datosObservatorio.events);
  const errorCatalogo = datosObservatorio.errors.find((error) => error.startsWith("Catálogo:"));

  return (
    <div className="space-y-14">
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-verde-500/12 via-white/[0.02] to-cian-400/8 p-7 sm:p-12">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-lima-400/18 blur-[90px] anim-drift" />
        <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="lima">
                <Icon name="check" className="h-3 w-3" /> Asociación Civil · IGJ 1921803
              </Badge>
              <Badge tone="cian">Miembro fundadora de la FACC</Badge>
              <Badge tone="slate">CABA · Argentina</Badge>
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Acción Cannábica  
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/70">
              {ORG.descripcion}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Boton onClick={() => irA("quienes")}>
                Conocer la asociación <Icon name="arrow" className="h-4 w-4" />
              </Boton>
              <Boton variante="fantasma" onClick={() => irA("contacto")}>
                <Icon name="mail" className="h-4 w-4" /> Contacto
              </Boton>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
              {ORG.socials.map((s) => (
                <a
                  key={s.red}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 text-xs text-emerald-50/60 transition hover:text-lima-300"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/12 bg-white/[0.04] transition group-hover:border-lima-500/40 group-hover:text-lima-300">
                    <Icon name={s.red === "Facebook" ? "face" : s.red === "Instagram" ? "insta" : "youtube"} className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block font-semibold text-emerald-50/85">{s.red}</span>
                    {s.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Hoja animada + KPIs */}
          <div className="space-y-4">
            <Panel className="relative overflow-hidden p-6">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lima-400/12 blur-3xl" />
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-lima-400/80">Ficha institucional</p>
                  <p className="mt-2 text-sm font-semibold text-white">{ORG.nombre}</p>
                </div>
                <svg viewBox="0 0 24 24" className="anim-sway h-12 w-12 text-lima-400" fill="currentColor">
                  <path d="M12 2c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z" opacity="0.85" />
                  <path d="M12 6v14" stroke="#04070a" strokeWidth="1.2" fill="none" />
                </svg>
              </div>
              <dl className="mt-4 space-y-2 text-xs">
                {[
                  ["CUIT", ORG.cuit],
                  ["IGJ", ORG.igj],
                  ["Sede", ORG.sede],
                  ["Contacto", ORG.email],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-3 border-b border-white/6 pb-2 last:border-0">
                    <dt className="w-20 shrink-0 text-emerald-50/45">{k}</dt>
                    <dd className="min-w-0 flex-1 break-words text-emerald-50/85">{v}</dd>
                  </div>
                ))}
              </dl>
            </Panel>

            <div className="grid grid-cols-2 gap-3">
              {KPIS.map((k, i) => (
                <Reveal key={k.label} delay={i * 90}>
                  <Panel className="h-full p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-50/45">{k.label}</p>
                    <p className="mt-1 text-3xl font-bold text-grad">
                      <Counter value={Number(k.display.replace(/[^\d.]/g, ""))} suffix={k.display.replace(/[\d.]/g, "")} />
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-emerald-50/50">{k.nota}</p>
                  </Panel>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- NOVEDADES PREVIEW ---------- */}
      <section>
        <SectionTitle kicker="Novedades" titulo="Lo último del ecosistema cannábico" icono="news" />
        <Panel hover={false} className="mb-5 p-5 sm:p-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
            <div>
              <Badge tone="lima">Evento en el Senado · {EVENTO_SENADO.fecha}</Badge>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-white">{NOVEDAD_SENADO.titulo}</h3>
              <p className="mt-3 text-sm leading-relaxed text-emerald-50/65">{NOVEDAD_SENADO.organizacion}</p>
              <a
                href={`#galeria/${EVENTO_SENADO.id}`}
                onClick={(event) => {
                  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  irAGaleria(EVENTO_SENADO.id);
                }}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-lima-300 hover:text-lima-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lima-300"
              >
                Ver galería del evento <Icon name="arrow" className="h-4 w-4" />
              </a>
            </div>
            <CarruselFotos fotos={EVENTO_SENADO.fotos} titulo={EVENTO_SENADO.titulo} />
          </div>
        </Panel>
        <div className="grid gap-4 md:grid-cols-3">
          {ultimas.map((n, i) => (
            <Reveal key={n.titular} delay={i * 90}>
              <Panel className="h-full p-5">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={n.categoria === "Legislación" ? "cian" : n.categoria === "Internacional" ? "violeta" : "lima"}>{n.categoria}</Badge>
                  <span className="font-mono text-[10px] text-emerald-50/40">{n.fecha}</span>
                </div>
                <h4 className="mt-3 text-sm font-semibold leading-snug text-white">{n.titular}</h4>
                <p className="mt-2 line-clamp-4 text-[11px] leading-relaxed text-emerald-50/60">{n.bajada}</p>
                <p className="mt-3 border-t border-white/8 pt-2 text-[10px] text-emerald-50/40">Fuente: {n.fuente}</p>
              </Panel>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- GRÁFICOS ---------- */}
      <section>
        <SectionTitle kicker="Analítica" titulo="Gráficas innovadoras e interactivas" bajada="Pasá el cursor, activá y desactivá series y hacé clic en los puntos para explorar." icono="chart" />
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AreaStream data={SERIE_MENSUAL} series={SERIES} />
          </div>
          <Radar ejes={RADAR_ACCA} />
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <MapaCalorGeo puntos={GEO_CALOR} />
          <Panel className="p-5">
            <h3 className="text-sm font-semibold text-white">Próximas actividades</h3>
            <p className="mt-1 text-xs text-emerald-50/55">Próximos encuentros con fecha confirmada · Observatorio</p>
            {errorCatalogo && <p role="status" className="mt-2 text-xs text-ambar-400">{errorCatalogo}</p>}
            <ul className="mt-4 space-y-3">
              {proximas.map((a) => (
                <li key={a.id} className="flex gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3">
                  <span className="grid min-h-11 w-12 shrink-0 place-items-center rounded-lg border border-lima-500/25 bg-lima-500/10 py-1 text-center font-mono text-[10px] leading-tight text-lima-300">
                    {a.start.slice(8, 10)}
                    <br />
                    {["", "ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"][Number(a.start.slice(5, 7))]}
                    <br />
                    {a.start.slice(0, 4)}
                  </span>
                  <span className="min-w-0">
                    <a href={a.sourceUrl} target="_blank" rel="noreferrer" className="block text-xs font-semibold text-white hover:text-lima-300">{a.name}</a>
                    <span className="mt-0.5 block text-[11px] text-emerald-50/55">
                      {a.city} · {a.kind}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            {proximas.length === 0 && <p className="mt-4 text-xs text-emerald-50/60">No hay próximos eventos con fecha confirmada en el catálogo disponible.</p>}
            <a
              href="#observatorio/cultura"
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                irACultura();
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-emerald-50/80 hover:border-lima-500/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lima-300"
            >
              Ver Cultura y encuentros <Icon name="arrow" className="h-4 w-4" />
            </a>
          </Panel>
        </div>
      </section>

    </div>
  );
}
