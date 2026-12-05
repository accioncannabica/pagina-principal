import { FACC, ORGANIZACIONES } from "../data/content";
import { Badge, Boton, Icon, Panel, Reveal, SectionTitle } from "../components/ui";
import type { FormEvent } from "react";
import type { Vista } from "../types";

function usuarioInstagram(url: string) {
  const usuario = url.split("/").filter(Boolean).pop();
  return usuario ? `@${usuario}` : "@";
}

export default function Facc({ irA }: { irA: (v: Vista) => void }) {
  const miembros = ORGANIZACIONES.filter((o) => o.facc && o.sigla !== "FACC");
  const fundadoras = miembros.filter((o) => FACC.fundadorasSiglas.includes(o.sigla));

  const prepararSolicitud = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const datos = new FormData(event.currentTarget);
    const organizacion = String(datos.get("organizacion") ?? "");
    const contacto = String(datos.get("contacto") ?? "");
    const cambios = String(datos.get("cambios") ?? "");
    const asunto = `Actualización de datos FACC — ${organizacion}`;
    const cuerpo = [
      "Solicitud de actualización de datos para la sección FACC.",
      "",
      `Organización: ${organizacion}`,
      `Contacto de respuesta: ${contacto}`,
      "",
      "Datos a actualizar:",
      cambios,
      "",
      "Esta solicitud requiere revisión y aprobación antes de publicar cualquier cambio.",
    ].join("\n");

    window.location.href = `mailto:${FACC.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  };

  return (
    <div className="space-y-12">
      <SectionTitle
        kicker="Federación"
        titulo={
          <>
            FACC · <span className="text-grad">Federación Argentina de Cannabis y Cáñamo</span>
          </>
        }
        bajada={FACC.identidad}
        emblema={<img src="/facc-logo.png" alt="Logo de la FACC" className="h-14 w-14 rounded-xl object-contain" />}
      />

      {/* Cabecera */}
      <Panel className="relative overflow-hidden p-7">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-lima-400/12 blur-[90px] anim-drift" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="lima">Fundada en {FACC.fundacion}</Badge>
              <Badge tone="cian">{FACC.miembros} organizaciones</Badge>
              <Badge tone="violeta">{FACC.provincias}</Badge>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-emerald-50/70">
              La FACC nuclea asociaciones civiles, fundaciones y cooperativas dedicadas a la investigación, la formación, el cultivo y la
              producción de derivados del cannabis y el cáñamo. Surge en 2022, en pleno proceso de reglamentación de la Ley 27.350 y de la
              Ley 27.669, y tiene como antecedente al Frente de Organizaciones Cannábicas Argentinas (FOCA).
            </p>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ["Contacto", FACC.email],
                ["Instagram", "@faccarg"],
                ["Antecedente", FACC.antecedente],
                ["Identidad", "Feminista y agroecológica"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-emerald-50/40">{k}</dt>
                  <dd className="mt-1 text-xs text-emerald-50/85">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={FACC.web} target="_blank" rel="noreferrer">
                <Boton>
                  <Icon name="globe" className="h-4 w-4" /> facc.info
                </Boton>
              </a>
              <a href={FACC.instagram} target="_blank" rel="noreferrer">
                <Boton variante="fantasma">
                  <Icon name="insta" className="h-4 w-4" /> @faccarg
                </Boton>
              </a>
              <Boton variante="fantasma" onClick={() => irA("redes")}>
                <Icon name="network" className="h-4 w-4" /> Ver grafo completo
              </Boton>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-lima-500/25 bg-lima-500/6 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-lima-400/80">Organizaciones fundadoras</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {FACC.fundadoras.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[11px] text-emerald-50/75">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lima-400" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[10px] text-emerald-50/45">
                De las 16 organizaciones iniciales (2022) se pasó a 25 asociaciones con personería jurídica en 9-10 provincias.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-cian-400/80">Asambleas</p>
              <ul className="mt-3 space-y-3">
                {FACC.asambleas.map((a) => (
                  <li key={a.n} className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white">{a.n}</span>
                      <span className="font-mono text-[10px] text-lima-300">{a.fecha}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-emerald-50/60">
                      {a.lugar} · organiza {a.org}
                    </p>
                    <p className="text-[10px] text-emerald-50/45">{a.asistentes}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Panel>

      {/* Comisión Directiva */}
      <section>
        <SectionTitle
          kicker="Autoridades"
          titulo="Comisión Directiva"
          bajada="Cargos principales de la nueva conducción, con sus organizaciones de referencia."
          icono="users"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {FACC.comisionDirectiva.map((autoridad, i) => (
            <Reveal key={autoridad.cargo} delay={i * 80}>
              <Panel className="h-full p-5">
                <Badge tone={i === 0 ? "lima" : i === 1 ? "cian" : "violeta"}>{autoridad.cargo}</Badge>
                <h3 className="mt-4 text-base font-semibold text-white">{autoridad.nombre}</h3>
                <p className="mt-2 text-xs leading-relaxed text-emerald-50/65">{autoridad.organizacion}</p>
                <p className="mt-1 font-mono text-[10px] text-emerald-50/45">{autoridad.territorio}</p>
              </Panel>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Líneas de trabajo */}
      <section>
        <SectionTitle kicker="Líneas de trabajo" titulo="Cuatro ejes de la Federación" icono="clipboard" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACC.lineas.map((l, i) => (
            <Reveal key={l.titulo} delay={i * 80}>
              <Panel className="h-full p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-cian-400/25 bg-cian-400/10 text-cian-400">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-white">{l.titulo}</h3>
                <p className="mt-2 text-[11px] leading-relaxed text-emerald-50/60">{l.texto}</p>
              </Panel>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Miembros */}
      <section>
        <SectionTitle
          kicker="Miembros"
          titulo="Organizaciones que integran la Federación"
          bajada="Nómina proporcionada por la FACC. Los datos no informados se identifican explícitamente hasta recibir una actualización."
          icono="network"
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {miembros.map((o, i) => (
            <Reveal key={o.sigla} delay={Math.min(i * 55, 400)}>
              <Panel className="flex h-full flex-col p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-lima-500/30 bg-lima-500/10 font-mono text-[10px] font-bold text-lima-300">
                    {o.sigla.slice(0, 3)}
                  </span>
                </div>
                <h3 className="mt-3 text-xs font-semibold leading-snug text-white">{o.nombre}</h3>
                <p className="mt-1 text-[10px] text-emerald-50/50">{o.territorio}</p>
                <p className="mt-2 text-[10px] leading-relaxed text-emerald-50/60">{o.eje}</p>
                <div className="mt-3 space-y-2 border-t border-white/8 pt-2">
                  <a href={`mailto:${o.contacto}`} className="block break-all font-mono text-[9px] text-lima-300/80 hover:text-lima-200">
                    {o.contacto}
                  </a>
                  {o.instagram ? (
                    <a href={o.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 font-mono text-[9px] text-cian-300/80 hover:text-cian-200">
                      <Icon name="insta" className="h-3 w-3" /> {usuarioInstagram(o.instagram)}
                    </a>
                  ) : (
                    <p className="font-mono text-[9px] text-emerald-50/35">Instagram no informado</p>
                  )}
                </div>
                <button onClick={() => irA("redes")} className="mt-auto pt-3 text-left text-[10px] font-semibold text-lima-300 hover:text-lima-200">
                  Ver en Redes →
                </button>
              </Panel>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Actualización de datos */}
      <section>
        <SectionTitle
          kicker="Mantenimiento"
          titulo="Proponer una actualización"
          bajada="La solicitud se prepara en tu cliente de correo. No se guarda ni publica automáticamente: el administrador debe revisarla, aprobarla y desplegar el cambio."
          icono="mail"
        />
        <Panel className="p-6">
          <form onSubmit={prepararSolicitud} className="grid gap-4 lg:grid-cols-2">
            <label className="space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-50/45">Organización</span>
              <input
                name="organizacion"
                required
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-emerald-50/25 focus:border-lima-500/50 focus:outline-none"
                placeholder="Nombre de la organización"
              />
            </label>
            <label className="space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-50/45">Correo de respuesta</span>
              <input
                name="contacto"
                type="email"
                required
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-emerald-50/25 focus:border-lima-500/50 focus:outline-none"
                placeholder="contacto@organizacion.org"
              />
            </label>
            <label className="space-y-2 lg:col-span-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-50/45">Datos a actualizar</span>
              <textarea
                name="cambios"
                required
                rows={5}
                className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-emerald-50/25 focus:border-lima-500/50 focus:outline-none"
                placeholder="Indicá nombre, correo, Instagram, territorio u otra corrección que deba revisarse."
              />
            </label>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-2">
              <Boton type="submit">
                <Icon name="mail" className="h-4 w-4" /> Preparar correo para revisión
              </Boton>
              <p className="text-[10px] leading-relaxed text-emerald-50/45">
                Destino: <span className="font-mono text-emerald-50/70">{FACC.email}</span>
              </p>
            </div>
          </form>
        </Panel>
      </section>

      {/* Fundadoras destacadas */}
      {fundadoras.length > 0 && (
        <section>
          <SectionTitle kicker="Detalle" titulo="Las seis fundadoras" icono="spark" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {fundadoras.map((o) => (
              <Panel key={o.sigla} className="p-4">
                <p className="text-xs font-semibold text-white">{o.nombre}</p>
                <p className="mt-1 text-[10px] text-lima-300/80">{o.territorio}</p>
                <p className="mt-2 text-[11px] leading-relaxed text-emerald-50/60">{o.eje}</p>
              </Panel>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
