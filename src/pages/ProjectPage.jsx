import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { projects } from "../data/projects";
import * as Visuals from "../components/visuals";
import TempoScroll from "../components/TempoScroll";
import Parallax from "../components/Parallax";
import "./projectpage.css";

export default function ProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const i = projects.findIndex((p) => p.id === id);
  const p = projects[i];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!p) {
    return (
      <main className="pp pp-missing wrap">
        <h1 className="display h-lg">Not found</h1>
        <Link to="/" className="btn btn--ghost">← Back home</Link>
      </main>
    );
  }

  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const Visual = Visuals[p.visual];

  return (
    <main className="pp" style={{ "--ac": `var(${p.accent})` }}>
      <div className="pp-top wrap">
        <Link to="/" className="pp-back mono">← All work</Link>
        {!p.pinned && (
          <div className="pp-head">
            <span className="mono pp-no">{p.no} / 06 — {p.category}</span>
            <h1 className="pp-name display">{p.name}</h1>
            <p className="pp-tagline serif">{p.tagline}</p>
          </div>
        )}
      </div>

      {/* the live, full-size feature. Tempo is self-contained (own head + recap). */}
      {p.pinned ? (
        <TempoScroll project={p} />
      ) : (
        <>
          <section className="pp-stage">
            <Parallax className="pp-stage-inner" speed={0.06}>
              {Visual && <Visual />}
            </Parallax>
            <p className="pp-hint mono">
              <span className="pp-hint-dot" /> {p.interaction}
            </p>
          </section>

          <section className="pp-case wrap">
            <p className="pp-summary">{p.summary}</p>
            <div className="pp-cols">
              <div>
                <span className="mono pp-coltitle">Challenge</span>
                <p>{p.problem}</p>
              </div>
              <div>
                <span className="mono pp-coltitle">Approach</span>
                <p>{p.approach}</p>
              </div>
            </div>
            <div className="pp-out">
              {p.outcomes.map((o) => (
                <div key={o.v} className="outcome">
                  <span className="outcome-k">{o.k}</span>
                  <span className="outcome-v mono">{o.v}</span>
                </div>
              ))}
            </div>
            <div className="pp-roles">
              {p.role.map((r) => (
                <span key={r} className="tag">{r}</span>
              ))}
              <span className="mono pp-year">{p.year}</span>
            </div>
          </section>
        </>
      )}

      {/* prev / next */}
      <nav className="pp-nav wrap">
        <button onClick={() => navigate(`/work/${prev.id}`)} className="pp-navbtn">
          <span className="mono">← Prev</span>
          <strong>{prev.name}</strong>
        </button>
        <button onClick={() => navigate(`/work/${next.id}`)} className="pp-navbtn pp-navbtn--r">
          <span className="mono">Next →</span>
          <strong>{next.name}</strong>
        </button>
      </nav>
    </main>
  );
}
