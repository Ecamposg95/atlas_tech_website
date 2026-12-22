import React, { useRef, useState } from "react";
import StatusTag from "./StatusTag";
import { core, suite } from "../content/atlasOne";
import "./app-showcase.css";

// Capturas reales de las aplicaciones de la suite, una pestaña por área.
// Patrón de pestañas accesible: flechas, Inicio y Fin mueven el foco y la selección.
const AppShowcase: React.FC = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const apps = suite.apps;

  const onKey = (e: React.KeyboardEvent) => {
    const last = apps.length - 1;
    const next: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    setActive(next[e.key]);
    tabs.current[next[e.key]]?.focus();
  };

  return (
    <div className="apps" data-testid="app-showcase">
      <div className="apps__tabs" role="tablist" aria-label="Aplicaciones de Atlas ONE" onKeyDown={onKey}>
        {apps.map((a, i) => (
          <button
            key={a.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`app-tab-${a.id}`}
            aria-controls={`app-panel-${a.id}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className="apps__tab"
            onClick={() => setActive(i)}
          >
            {a.tab}
          </button>
        ))}
      </div>

      {apps.map((a, i) => {
        const status = core.modules.find((m) => m.name === a.name)?.status;
        return (
          <div
            key={a.id}
            role="tabpanel"
            id={`app-panel-${a.id}`}
            aria-labelledby={`app-tab-${a.id}`}
            hidden={i !== active}
            className="apps__panel"
          >
            <div className="apps__copy">
              <div className="apps__meta">
                <span className="apps__name">{a.name}</span>
                {status && <StatusTag status={status} />}
              </div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              <ul>
                {a.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <figure className="apps__shot">
              <img src={a.image} alt={a.alt} width={a.width} height={a.height} loading="lazy" decoding="async" />
            </figure>
          </div>
        );
      })}
      <p className="figure-note">{suite.note}</p>
    </div>
  );
};

export default AppShowcase;
