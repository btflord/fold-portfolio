import { useRef } from "react";
import { useInView, usePointer } from "../hooks";
import { studio } from "../data/projects";
import { useGo } from "../nav-helpers";
import Parallax from "./Parallax";
import "./contact.css";

export default function Contact() {
  const [ref, inView] = useInView();
  const go = useGo();
  const handsRef = useRef(null);
  const pt = usePointer(handsRef);
  const gap = pt.inside ? Math.max(2, (1 - (1 - Math.abs(pt.x))) * 40) : 30;

  return (
    <section className="section contact" id="contact" ref={ref}>
      <div className="wrap contact-inner">
        <p className={`mono eyebrow reveal ${inView ? "in" : ""}`}>Start something</p>

        <div className="contact-hands" ref={handsRef} aria-hidden="true">
          <svg viewBox="0 0 400 120">
            <g transform={`translate(${-gap} 0)`}>
              <line x1="0" y1="60" x2="150" y2="60" className="ct-arm" />
              <circle cx="150" cy="60" r="5" className="ct-tip" />
            </g>
            <g transform={`translate(${gap} 0)`}>
              <line x1="400" y1="60" x2="250" y2="60" className="ct-arm" />
              <circle cx="250" cy="60" r="5" className="ct-tip" />
            </g>
            {gap <= 6 && <circle cx="200" cy="60" r="10" className="ct-spark" />}
          </svg>
        </div>

        <Parallax speed={0.07}>
          <h2 className={`display contact-title reveal ${inView ? "in" : ""}`} style={{ "--rd": "60ms" }}>
            Let's reach for
            <br />
            the same idea.
          </h2>
        </Parallax>

        <div className={`contact-actions reveal ${inView ? "in" : ""}`} style={{ "--rd": "140ms" }}>
          <a href={`mailto:${studio.contactEmail}`} className="btn">
            {studio.contactEmail} <span className="arr">→</span>
          </a>
          <button className="btn btn--ghost" onClick={() => go("work")}>
            Revisit the work
          </button>
        </div>
      </div>
    </section>
  );
}
