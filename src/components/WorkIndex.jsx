import { Link } from "react-router-dom";
import { useInView } from "../hooks";
import { projects } from "../data/projects";
import Parallax from "./Parallax";
import "./work.css";

export default function WorkIndex() {
  const [ref, inView] = useInView();

  return (
    <section className="section work" id="work" ref={ref}>
      <div className="wrap">
        <Parallax className="work-head" speed={0.05}>
          <p className={`mono eyebrow reveal ${inView ? "in" : ""}`}>Selected work — 2023 / 2026</p>
          <h2 className={`display h-lg reveal ${inView ? "in" : ""}`} style={{ "--rd": "60ms" }}>
            Six products,
            <br />
            six ways to interact.
          </h2>
        </Parallax>

        <ol className="work-list">
          {projects.map((p, i) => (
            <li
              key={p.id}
              className={`work-row reveal ${inView ? "in" : ""}`}
              style={{ "--rd": `${120 + i * 70}ms`, "--ac": `var(${p.accent})` }}
            >
              <Link to={`/work/${p.id}`} className="work-link">
                <span className="work-no mono">{p.no}</span>
                <span className="work-name">{p.name}</span>
                <span className="work-type">{p.type}</span>
                <span className="work-cat mono">{p.category}</span>
                <span className="work-year mono">{p.year}</span>
                <span className="work-arr" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
