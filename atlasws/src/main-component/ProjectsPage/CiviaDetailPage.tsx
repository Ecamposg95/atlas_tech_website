import React, { Fragment } from "react";
import { Link, Navigate } from "react-router-dom";
import { ChromeHeader, ChromeFooter } from "../../site/components/SiteChrome";
import Scrollbar from "../../components/scrollbar/scrollbar";
import { getProjectBySlug } from "../../data/projects";

// CIVIA: ficha escrita sobre lo que existe en el repo civIA (v0.3). Cada módulo dice su
// estado; lo que está fuera del MVP se nombra como tal. Sin pesos 700 (regla de marca).
const CV_FONT = "'Inter', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif";
const NAVY = "#0a1a2f";
const NAVY_ALT = "#08172a";
const PANEL = "#0d2138";
const ACCENT = "#2e6fb0";
const ACCENT_2 = "#5b9bd5";
const TEXT = "#eaf1f8";
const MUTED = "rgba(234,241,248,0.66)";
const FAINT = "rgba(234,241,248,0.5)";
const LINE = "rgba(234,241,248,0.10)";

const CiviaStyles = () => (
  <style>{`
    .cv { background:${NAVY}; color:${TEXT}; font-family:${CV_FONT}; -webkit-font-smoothing:antialiased; }
    .cv h1,.cv h2,.cv h3 { font-family:${CV_FONT}; margin:0; letter-spacing:-0.025em; font-weight:300; color:#fff; }
    .cv-eyebrow { font-size:12px; letter-spacing:.24em; text-transform:uppercase; color:${ACCENT_2}; font-weight:500; margin-bottom:18px; }
    .cv-kicker { font-size:12px; letter-spacing:.18em; text-transform:uppercase; color:${FAINT}; font-weight:500; }
    .cv-sec { border-top:1px solid ${LINE}; padding:clamp(72px, 10vw, 124px) 0; }
    .cv-h2 { font-size:clamp(2rem, 4.5vw, 3.4rem); line-height:1.04; }
    .cv-lead { font-size:16.5px; color:${MUTED}; font-weight:300; line-height:1.7; margin:18px 0 0; max-width:600px; }
    .cv-btn { display:inline-flex; align-items:center; gap:11px; font-size:14px; font-weight:500; padding:14px 26px; border-radius:999px;
      text-decoration:none; transition:background .25s, color .25s, border-color .25s; white-space:nowrap; }
    .cv-btn-fill { background:${TEXT}; color:${NAVY}; border:1px solid ${TEXT}; }
    .cv-btn-fill:hover { background:#fff; color:${NAVY}; }
    .cv-btn-line { background:transparent; color:${TEXT}; border:1px solid rgba(234,241,248,.28); }
    .cv-btn-line:hover { border-color:${ACCENT_2}; color:${ACCENT_2}; }
    .cv-btn:focus-visible { outline:2px solid ${ACCENT_2}; outline-offset:3px; }
    .cv-card { background:${PANEL}; border:1px solid ${LINE}; border-radius:18px; transition:border-color .3s, transform .3s; }
    .cv-card:hover { border-color:rgba(91,155,213,.45); transform:translateY(-3px); }
    .cv-tag { font-family:'JetBrains Mono', ui-monospace, Menlo, monospace; font-size:12px; padding:4px 12px; border-radius:999px;
      border:1px solid rgba(255,161,74,.55); color:#FFA14A; white-space:nowrap; }
    .cv-tag--concepto { border-color:rgba(234,241,248,.3); color:${MUTED}; }
    .cv-grid { display:grid; gap:16px; grid-template-columns:repeat(auto-fill, minmax(min(300px, 100%), 1fr)); }
    .cv-split { display:grid; grid-template-columns:minmax(0, .8fr) minmax(0, 1.2fr); gap:clamp(32px, 6vw, 72px); align-items:start; }
    .cv-row { display:grid; grid-template-columns:150px minmax(0, 1fr); gap:24px; padding:24px 0; border-top:1px solid ${LINE}; }
    .cv-step { display:flex; gap:22px; padding:20px 4px; border-bottom:1px solid ${LINE}; }
    .cv-mono { font-family:'JetBrains Mono', ui-monospace, Menlo, monospace; font-size:13px; color:${ACCENT_2}; }
    @media (max-width: 860px) { .cv-split { grid-template-columns:minmax(0, 1fr); } }
    @media (max-width: 560px) { .cv-row { grid-template-columns:minmax(0, 1fr); gap:8px; } .cv-btn { width:100%; justify-content:center; } }
    @media (prefers-reduced-motion: reduce) { .cv-card, .cv-btn { transition:none; } .cv-card:hover { transform:none; } }
  `}</style>
);

const Tag: React.FC<{ status: string }> = ({ status }) => (
  <span className={`cv-tag${status === "Concepto" ? " cv-tag--concepto" : ""}`}>{status}</span>
);

const GridBg: React.FC = () => (
  <div
    aria-hidden="true"
    style={{
      position: "absolute", inset: 0, opacity: 0.05,
      backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
      backgroundSize: "48px 48px",
      maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, #000 30%, transparent 80%)",
      WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, #000 30%, transparent 80%)",
    }}
  />
);

const today: { k: string; v: string }[] = [
  { k: "Hoy", v: "CIVIA Agua, versión 0.3: doce módulos que funcionan de punta a punta como demostración con datos de ejemplo. Todavía no opera en un organismo." },
  { k: "Siguiente", v: "Configurar la demostración con la estructura de un organismo real (áreas, roles y catálogos) y acompañar su primera operación." },
  { k: "Fuera del MVP", v: "Facturación y pagos, cálculo tarifario, ejecución fiscal, restricción y reconexión, macromedición, laboratorio de calidad, almacén, recursos humanos y contabilidad." },
  { k: "En concepto", v: "CIVIA Municipal: la misma arquitectura para atención ciudadana, trámites, expedientes, transparencia y obras de gobiernos municipales." },
];

const problems: string[] = [
  "Reportes que llegan por teléfono, ventanilla y redes sin un folio único",
  "Quejas que se turnan de palabra y se pierden entre áreas",
  "Cuadrillas sin evidencia de lo que encontraron y lo que hicieron",
  "Oficios con plazo que vencen sin que nadie lo note",
  "Reparto de pipas sin registro de rutas ni de volumen entregado",
  "Muestras de calidad del agua guardadas en hojas de cálculo",
  "Personas que no saben en qué va su reporte",
  "Dirección sin un tablero de lo que pasa hoy",
];

const flow: { title: string; text: string }[] = [
  { title: "La persona reporta", text: "Levanta una fuga desde el portal público, sin crear cuenta, y recibe su folio." },
  { title: "Atención a usuarios turna", text: "Clasifica la solicitud y la asigna al área responsable." },
  { title: "Operación genera la orden", text: "La solicitud se convierte en orden de trabajo, con cuadrilla, prioridad y agenda." },
  { title: "La cuadrilla documenta", text: "Sube evidencia de antes y después, registra materiales y cierra técnicamente." },
  { title: "La persona da seguimiento", text: "Consulta el avance por folio en una línea de tiempo." },
  { title: "Dirección mide", text: "El tablero y el mapa se actualizan con cada cierre." },
];

const profiles: { tag: string; title: string; text: string }[] = [
  { tag: "Dirección", title: "Dirección general", text: "Un tablero con indicadores por categoría, área y estatus, el mapa operativo y un informe en PDF por periodo." },
  { tag: "Atención", title: "Atención a usuarios", text: "Un solo lugar para recibir, clasificar y turnar, con el historial completo de cada solicitud." },
  { tag: "Campo", title: "Operación y cuadrillas", text: "Órdenes con prioridad y agenda, evidencia de antes y después y cierre técnico." },
  { tag: "Inspección", title: "Inspectores", text: "Órdenes de inspección en tablero, con asignación y dictamen." },
  { tag: "Control", title: "Contraloría y transparencia", text: "Auditoría de cada cambio: quién hizo qué, cuándo y con qué evidencia." },
  { tag: "Personas", title: "Ciudadanía", text: "Reporte con folio real y seguimiento en línea, sin trasladarse ni crear una cuenta." },
];

const architecture: { k: string; v: string }[] = [
  { k: "Varios organismos", v: "Cada organismo tiene sus datos, sus áreas y su numeración de folios, en la misma plataforma." },
  { k: "Roles", v: "Catorce roles, de dirección general a lecturista. Leer está abierto a quien inicia sesión; escribir depende del rol." },
  { k: "Marca propia", v: "La interfaz toma el color y el nombre de cada organismo, con tema oscuro y claro." },
  { k: "Auditoría", v: "Cada cambio de estatus queda registrado con su responsable y su fecha." },
];

const CiviaDetailPage: React.FC = () => {
  const project = getProjectBySlug("civia");
  if (!project) return <Navigate to="/portafolio" replace />;
  const modules = project.modules ?? [];
  const built = modules.filter((m) => m.status !== "Concepto").length;

  return (
    <Fragment>
      <div className="service-page inner-page">
        <div className="body_wrap cv">
          <ChromeHeader />
          <CiviaStyles />
          <main>
            {/* Portada */}
            <section
              data-testid="civia-hero"
              style={{ position: "relative", minHeight: "92svh", display: "flex", alignItems: "center", overflow: "hidden", padding: "150px 0 90px", background: `radial-gradient(120% 90% at 75% 10%, #103056 0%, ${NAVY} 55%, ${NAVY_ALT} 100%)` }}
            >
              <GridBg />
              <div className="container" style={{ position: "relative" }}>
                <nav aria-label="Ruta" style={{ display: "flex", flexWrap: "wrap", gap: 8, fontSize: 12, letterSpacing: ".06em", color: FAINT, textTransform: "uppercase", marginBottom: 34 }}>
                  <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>Inicio</Link><span>/</span>
                  <Link to="/portafolio" style={{ color: "inherit", textDecoration: "none" }}>Portafolio</Link><span>/</span>
                  <span style={{ color: TEXT }}>CIVIA</span>
                </nav>
                <div style={{ maxWidth: 860 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginBottom: 26 }}>
                    <span className="cv-kicker" style={{ color: ACCENT_2 }}>GovTech · Un producto de Atlas Tech</span>
                    <Tag status={project.estado} />
                  </div>
                  <h1 style={{ fontSize: "clamp(3rem, 8vw, 6.2rem)", lineHeight: 0.98 }}>CIVIA</h1>
                  <p style={{ fontSize: "clamp(1.15rem, 2.4vw, 1.9rem)", fontWeight: 300, color: ACCENT_2, lineHeight: 1.2, margin: "14px 0 0" }}>
                    {project.subtitulo}
                  </p>
                  <p className="cv-lead" style={{ fontSize: "clamp(1rem, 1.5vw, 1.2rem)" }}>
                    Convierte cada reporte ciudadano en una orden de trabajo trazable, medible y auditable.
                    Recibe, turna, atiende, documenta, mide y mejora.
                  </p>
                  <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 36 }}>
                    <a href="#modulos" className="cv-btn cv-btn-fill">Ver los módulos</a>
                    <a href="#hoy" className="cv-btn cv-btn-line">Dónde está hoy</a>
                  </div>
                </div>
              </div>
            </section>

            {/* Dónde está hoy */}
            <section id="hoy" className="cv-sec" style={{ background: NAVY }}>
              <div className="container">
                <div className="cv-split">
                  <div>
                    <div className="cv-eyebrow">Dónde está hoy</div>
                    <h2 className="cv-h2">Un MVP que se puede recorrer completo.</h2>
                    <p className="cv-lead">
                      CIVIA es una suite modular para la operación de entes públicos. Su primera línea es CIVIA Agua,
                      para organismos operadores de agua, alcantarillado y saneamiento.
                    </p>
                  </div>
                  <div style={{ borderBottom: `1px solid ${LINE}` }}>
                    {today.map((row) => (
                      <div className="cv-row" key={row.k}>
                        <div className="cv-kicker" style={{ color: ACCENT_2, paddingTop: 3 }}>{row.k}</div>
                        <div style={{ fontSize: 16, fontWeight: 300, lineHeight: 1.6 }}>{row.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* El problema */}
            <section className="cv-sec" style={{ background: NAVY_ALT }}>
              <div className="container">
                <div style={{ maxWidth: 720, marginBottom: 48 }}>
                  <div className="cv-eyebrow">El punto de partida</div>
                  <h2 className="cv-h2">Una queja que nadie puede rastrear.</h2>
                  <p className="cv-lead">
                    En muchos organismos el reporte de una fuga pasa por varias manos sin dejar rastro. Eso es lo que
                    CIVIA ordena.
                  </p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))", columnGap: 28, borderTop: `1px solid ${LINE}` }}>
                  {problems.map((p) => (
                    <div key={p} style={{ padding: "18px 0", borderBottom: `1px solid ${LINE}`, fontSize: 15, color: "rgba(234,241,248,.8)", fontWeight: 300, lineHeight: 1.45 }}>
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Flujo */}
            <section className="cv-sec" style={{ background: NAVY }}>
              <div className="container">
                <div className="cv-split">
                  <div>
                    <div className="cv-eyebrow">El recorrido</div>
                    <h2 className="cv-h2">De la fuga reportada a la orden cerrada.</h2>
                    <p className="cv-lead">
                      Es el flujo que hoy se puede recorrer en la demostración, con folio real en cada paso.
                    </p>
                    <p className="cv-mono" style={{ marginTop: 22 }}>CIV-ORG-AGUA-2026-SOL00001</p>
                    <p style={{ fontSize: 13, color: FAINT, margin: "6px 0 0" }}>Formato del folio; cada organismo numera por separado.</p>
                  </div>
                  <ol style={{ listStyle: "none", margin: 0, padding: 0, borderTop: `1px solid ${LINE}` }} data-testid="civia-flow">
                    {flow.map((step, i) => (
                      <li className="cv-step" key={step.title}>
                        <span className="cv-mono" style={{ width: 28, flexShrink: 0, paddingTop: 3 }}>{String(i + 1).padStart(2, "0")}</span>
                        <div>
                          <div style={{ fontSize: 17, color: "#fff", lineHeight: 1.3 }}>{step.title}</div>
                          <div style={{ fontSize: 15, color: MUTED, fontWeight: 300, lineHeight: 1.55, marginTop: 4 }}>{step.text}</div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>

            {/* Módulos */}
            <section id="modulos" className="cv-sec" style={{ background: NAVY_ALT }}>
              <div className="container">
                <div style={{ maxWidth: 680, marginBottom: 48 }}>
                  <div className="cv-eyebrow">Suite modular</div>
                  <h2 className="cv-h2">{built} módulos construidos, uno en concepto.</h2>
                  <p className="cv-lead">Cada módulo lleva su estado. Los construidos funcionan hoy en la demostración.</p>
                </div>
                <div className="cv-grid" data-testid="civia-modules">
                  {modules.map((m) => (
                    <article key={m.key} className="cv-card" style={{ padding: "24px 24px 26px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 14 }}>
                        <span className="cv-mono">{m.code}</span>
                        <Tag status={m.status} />
                      </div>
                      <h3 style={{ fontSize: 18, fontWeight: 400, lineHeight: 1.2 }}>{m.name}</h3>
                      <p style={{ fontSize: 14, color: MUTED, fontWeight: 300, lineHeight: 1.55, margin: "10px 0 0" }}>{m.desc}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Perfiles */}
            <section className="cv-sec" style={{ background: NAVY }}>
              <div className="container">
                <div style={{ maxWidth: 680, marginBottom: 48 }}>
                  <div className="cv-eyebrow">Para todo el organismo</div>
                  <h2 className="cv-h2">Lo que cambia para cada quien.</h2>
                </div>
                <div className="cv-grid">
                  {profiles.map((pr) => (
                    <article key={pr.title} className="cv-card" style={{ padding: "28px 26px 30px" }}>
                      <div className="cv-kicker" style={{ color: ACCENT_2, marginBottom: 12 }}>{pr.tag}</div>
                      <h3 style={{ fontSize: 20, fontWeight: 400, lineHeight: 1.2 }}>{pr.title}</h3>
                      <p style={{ fontSize: 14.5, color: MUTED, fontWeight: 300, lineHeight: 1.6, margin: "12px 0 0" }}>{pr.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Arquitectura */}
            <section className="cv-sec" style={{ background: NAVY_ALT }}>
              <div className="container">
                <div className="cv-split">
                  <div>
                    <div className="cv-eyebrow">Cómo está hecha</div>
                    <h2 className="cv-h2">De un organismo a varios, sin rehacerla.</h2>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 28 }}>
                      {project.stack.map((t) => (
                        <span key={t} style={{ fontSize: 13.5, fontWeight: 300, padding: "8px 16px", borderRadius: 999, background: PANEL, border: `1px solid ${LINE}` }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ borderBottom: `1px solid ${LINE}` }}>
                    {architecture.map((row) => (
                      <div className="cv-row" key={row.k}>
                        <div className="cv-kicker" style={{ color: ACCENT_2, paddingTop: 3 }}>{row.k}</div>
                        <div style={{ fontSize: 16, fontWeight: 300, lineHeight: 1.6 }}>{row.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Cierre */}
            <section className="cv-sec" style={{ position: "relative", overflow: "hidden", background: `radial-gradient(120% 100% at 50% 0%, #103056 0%, ${NAVY} 60%)` }}>
              <GridBg />
              <div className="container" style={{ position: "relative", textAlign: "center" }}>
                <div className="cv-eyebrow">CIVIA · Atlas Tech</div>
                <h2 style={{ fontSize: "clamp(2.1rem, 5.2vw, 4rem)", lineHeight: 1.04, margin: "0 auto", maxWidth: 860 }}>
                  ¿Tu organismo quiere ver su operación en un solo lugar?
                </h2>
                <p className="cv-lead" style={{ margin: "22px auto 0" }}>
                  Empezamos con un diagnóstico y una demostración configurada con tus áreas, roles y catálogos.
                </p>
                <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 36 }}>
                  <Link to="/contacto" className="cv-btn cv-btn-fill">Agenda una demostración</Link>
                  <Link to="/portafolio" className="cv-btn cv-btn-line">Volver al portafolio</Link>
                </div>
              </div>
            </section>
          </main>
          <ChromeFooter />
          <Scrollbar />
        </div>
      </div>
    </Fragment>
  );
};

export default CiviaDetailPage;
